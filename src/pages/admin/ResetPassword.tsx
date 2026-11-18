import { FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    const checkRecoverySession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (active) {
        setReady(Boolean(session));
        setLoading(false);
      }
    };
    void checkRecoverySession();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" || session) {
        setReady(true);
      }
      if (!session && event === "SIGNED_OUT") {
        setReady(false);
      }
      setLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password.length < 8) {
      toast.error("পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("দুটি পাসওয়ার্ড মিলছে না");
      return;
    }

    setSaving(true);
    const { error } = await supabase.auth.updateUser({ password });
    setSaving(false);
    if (error) {
      toast.error("পাসওয়ার্ড আপডেট করা যায়নি: " + error.message);
      return;
    }

    toast.success("পাসওয়ার্ড সেট হয়েছে। এখন লগইন করুন।");
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 pt-16">
      <Card className="w-full max-w-md border-primary/20 shadow-xl">
        <CardContent className="p-8">
          <div className="mb-7 text-center">
            <Lock className="mx-auto mb-3 h-8 w-8 text-primary" />
            <h1 className="font-serif text-2xl font-bold text-primary">নতুন পাসওয়ার্ড সেট করুন</h1>
            <p className="mt-2 text-sm text-muted-foreground">আপনার অ্যাকাউন্টের জন্য একটি ব্যক্তিগত পাসওয়ার্ড বেছে নিন।</p>
          </div>

          {loading ? (
            <div className="flex justify-center py-6" role="status" aria-label="যাচাই করা হচ্ছে">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
            </div>
          ) : ready ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="new-password">নতুন পাসওয়ার্ড</Label>
                <Input id="new-password" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(event) => setPassword(event.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">পাসওয়ার্ড নিশ্চিত করুন</Label>
                <Input id="confirm-password" type="password" autoComplete="new-password" minLength={8} required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
              </div>
              <Button type="submit" className="w-full" disabled={saving}>
                {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                পাসওয়ার্ড সংরক্ষণ করুন
              </Button>
            </form>
          ) : (
            <div className="space-y-4 text-center">
              <p className="text-sm text-muted-foreground">লিংকটি মেয়াদোত্তীর্ণ বা ইতিমধ্যে ব্যবহৃত হয়েছে। নতুন লিংকের জন্য অ্যাডমিনের সঙ্গে যোগাযোগ করুন।</p>
              <Button type="button" variant="outline" className="w-full" onClick={() => navigate("/admin/login")}>
                লগইন পাতায় ফিরুন
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ResetPassword;