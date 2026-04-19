import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Briefcase, MapPin, Clock, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Job {
  id: string;
  title: string;
  department: string;
  description: string | null;
  requirements: string | null;
  created_at: string;
}

const Career = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [applyJob, setApplyJob] = useState<Job | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", cover_letter: "" });
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    supabase.from("job_listings").select("*").order("created_at", { ascending: false }).then(({ data }) => {
      setJobs(data || []);
      setLoading(false);
    });
  }, []);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyJob || !form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }
    setSubmitting(true);

    let cv_url: string | null = null;
    if (cvFile) {
      const ext = cvFile.name.split(".").pop();
      const path = `cvs/${Date.now()}.${ext}`;
      const { error: uploadErr } = await supabase.storage.from("uploads").upload(path, cvFile);
      if (!uploadErr) {
        const { data: urlData } = supabase.storage.from("uploads").getPublicUrl(path);
        cv_url = urlData.publicUrl;
      }
    }

    const { error } = await supabase.from("job_applications").insert({
      job_id: applyJob.id,
      job_title: applyJob.title,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      cover_letter: form.cover_letter.trim() || null,
      cv_url,
    });

    setSubmitting(false);
    if (error) {
      toast.error("Failed to submit application. Please try again.");
    } else {
      toast.success("Application submitted successfully!");
      setApplyJob(null);
      setForm({ name: "", email: "", phone: "", cover_letter: "" });
      setCvFile(null);
    }
  };

  return (
    <div className="min-h-screen pt-16">
      <section className="bg-primary text-primary-foreground py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Careers</h1>
          <p className="text-lg text-primary-foreground/80">Build your career at Captain Group — join our team.</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          {loading ? (
            <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>
          ) : jobs.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-bold font-serif mb-2">No open positions right now</h3>
                <p className="text-muted-foreground">Check back later for new opportunities.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {jobs.map((job) => (
                <Card key={job.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold font-serif">{job.title}</h3>
                        <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
                          <Badge variant="secondary">{job.department}</Badge>
                          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> Chattogram</span>
                          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Full-time</span>
                        </div>
                        {job.description && <p className="text-muted-foreground mt-3 text-sm line-clamp-2">{job.description}</p>}
                      </div>
                      <Button onClick={() => setApplyJob(job)} className="bg-secondary text-secondary-foreground hover:bg-secondary/90 shrink-0">
                        Apply Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Apply Dialog */}
      <Dialog open={!!applyJob} onOpenChange={() => setApplyJob(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-serif">Apply for — {applyJob?.title}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleApply} className="space-y-4">
            <div>
              <Label>Name *</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={100} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Email *</Label>
                <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={255} required />
              </div>
              <div>
                <Label>Phone *</Label>
                <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} maxLength={20} required />
              </div>
            </div>
            <div>
              <Label>Upload CV</Label>
              <Input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setCvFile(e.target.files?.[0] || null)} />
            </div>
            <div>
              <Label>Cover Letter</Label>
              <Textarea rows={3} value={form.cover_letter} onChange={(e) => setForm({ ...form, cover_letter: e.target.value })} maxLength={1000} />
            </div>
            <Button type="submit" disabled={submitting} className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
              {submitting ? "Submitting..." : "Submit Application"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Career;
