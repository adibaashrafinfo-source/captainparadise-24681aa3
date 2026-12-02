import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Plus, Save, Send, Trash2, ArrowUp, ArrowDown, Globe, Image as ImageIcon, Anchor, Mail } from "lucide-react";
import { supabase } from "@/integrations/api/client";
type Json = unknown;
import ImageUpload from "@/components/admin/ImageUpload";
import {
  defaultSiteContent,
  mergeSiteContent,
  SITE_CONTENT_KEYS,
  SiteContent,
  SiteContentKey,
} from "@/lib/siteContent";

/** Loads the unpublished draft when one exists, otherwise the published content. */
const loadEditable = async (): Promise<{ content: SiteContent; hasDraft: boolean }> => {
  const [pub, drafts] = await Promise.all([
    supabase.from("site_content").select("key, content"),
    supabase.from("site_content_drafts").select("key, content"),
  ]);
  if (pub.error) throw pub.error;
  if (drafts.error) throw drafts.error;
  const toRows = (rows: { key: string; content: Json }[] | null) => {
    const out: Record<string, unknown> = {};
    for (const r of rows ?? []) if ((SITE_CONTENT_KEYS as string[]).includes(r.key)) out[r.key] = r.content;
    return out;
  };
  const draftRows = toRows(drafts.data);
  const hasDraft = Object.keys(draftRows).length > 0;
  return {
    content: mergeSiteContent(hasDraft ? draftRows : toRows(pub.data)),
    hasDraft,
  };
};

const move = <T,>(arr: T[], from: number, to: number): T[] => {
  if (to < 0 || to >= arr.length) return arr;
  const copy = [...arr];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
};

const SiteContentAdmin = () => {
  const queryClient = useQueryClient();
  const [content, setContent] = useState<SiteContent>(defaultSiteContent);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [hasDraft, setHasDraft] = useState(false);

  useEffect(() => {
    loadEditable()
      .then(({ content, hasDraft }) => {
        setContent(content);
        setHasDraft(hasDraft);
      })
      .catch((e) => toast.error("Site content load failed: " + e.message))
      .finally(() => setLoading(false));
  }, []);

  const setKey = <K extends SiteContentKey>(key: K, patch: Partial<SiteContent[K]>) =>
    setContent((c) => ({ ...c, [key]: { ...c[key], ...patch } }));

  const rowsFor = (keys: SiteContentKey[]) =>
    keys.map((key) => ({ key, content: content[key] as unknown as Json }));

  const saveDraft = async () => {
    setSaving(true);
    const { error } = await supabase
      .from("site_content_drafts")
      .upsert(rowsFor(SITE_CONTENT_KEYS).map((r) => ({ ...r, updated_at: new Date().toISOString() })), { onConflict: "key" });
    setSaving(false);
    if (error) return toast.error("Draft save failed: " + error.message);
    setHasDraft(true);
    toast.success("Draft saved (not live yet)");
  };

  const publish = async () => {
    if (!window.confirm("Publish these changes to the live website?")) return;
    setSaving(true);
    const now = new Date().toISOString();
    const { error } = await supabase
      .from("site_content")
      .upsert(rowsFor(SITE_CONTENT_KEYS).map((r) => ({ ...r, updated_at: now })), { onConflict: "key" });
    if (!error) {
      await supabase.from("site_content_drafts").delete().in("key", SITE_CONTENT_KEYS);
    }
    setSaving(false);
    if (error) return toast.error("Publish failed: " + error.message);
    setHasDraft(false);
    queryClient.invalidateQueries({ queryKey: ["site-content"] });
    toast.success("Published to the live website");
  };

  const discardDraft = async () => {
    if (!window.confirm("Discard the draft and reload the published content?")) return;
    setLoading(true);
    await supabase.from("site_content_drafts").delete().in("key", SITE_CONTENT_KEYS);
    const { content } = await loadEditable();
    setContent(content);
    setHasDraft(false);
    setLoading(false);
    toast.success("Draft discarded");
  };

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" /> Loading site content…
      </div>
    );
  }

  const { brand, header, footer, contact } = content;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-2xl font-bold font-serif">Site Content (CMS)</h2>
          <p className="text-sm text-muted-foreground">
            Header, logo, footer and contact page. Save a draft anytime; <b>Publish</b> makes it live.
            {hasDraft && <span className="ml-2 text-yellow-700">● Unpublished draft exists</span>}
          </p>
        </div>
        <div className="flex gap-2">
          {hasDraft && (
            <Button variant="outline" onClick={discardDraft} disabled={saving}>Discard draft</Button>
          )}
          <Button variant="outline" onClick={saveDraft} disabled={saving}>
            <Save className="h-4 w-4 mr-2" /> Save draft
          </Button>
          <Button onClick={publish} disabled={saving}>
            {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Send className="h-4 w-4 mr-2" />} Publish
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Brand + logo */}
        <Card>
          <CardContent className="p-6 space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2"><ImageIcon className="h-5 w-5 text-secondary" /> Logo & Brand (Header)</h3>
            <div>
              <Label>Logo image</Label>
              <ImageUpload value={brand.logoUrl} onChange={(url) => setKey("brand", { logoUrl: url })} folder="site" />
              <p className="text-xs text-muted-foreground mt-1">Empty = built-in logo.</p>
            </div>
            <div><Label>Brand name</Label><Input value={brand.name} onChange={(e) => setKey("brand", { name: e.target.value })} /></div>
            <div><Label>Tagline (under name)</Label><Input value={brand.tagline} onChange={(e) => setKey("brand", { tagline: e.target.value })} /></div>
          </CardContent>
        </Card>

        {/* Header menu */}
        <Card>
          <CardContent className="p-6 space-y-3">
            <h3 className="font-semibold text-lg flex items-center gap-2"><Globe className="h-5 w-5 text-secondary" /> Header Menu</h3>
            {header.links.map((link, i) => (
              <div key={i} className="flex items-center gap-2">
                <Input className="w-32" value={link.label} placeholder="Label" onChange={(e) => {
                  const links = [...header.links]; links[i] = { ...link, label: e.target.value }; setKey("header", { links });
                }} />
                <Input value={link.path} placeholder="/path" onChange={(e) => {
                  const links = [...header.links]; links[i] = { ...link, path: e.target.value }; setKey("header", { links });
                }} />
                <Switch checked={link.visible} onCheckedChange={(v) => {
                  const links = [...header.links]; links[i] = { ...link, visible: v }; setKey("header", { links });
                }} />
                <Button size="icon" variant="ghost" onClick={() => setKey("header", { links: move(header.links, i, i - 1) })}><ArrowUp className="h-4 w-4" /></Button>
                <Button size="icon" variant="ghost" onClick={() => setKey("header", { links: move(header.links, i, i + 1) })}><ArrowDown className="h-4 w-4" /></Button>
                <Button size="icon" variant="ghost" onClick={() => setKey("header", { links: header.links.filter((_, j) => j !== i) })}><Trash2 className="h-4 w-4 text-destructive" /></Button>
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={() => setKey("header", { links: [...header.links, { label: "New", path: "/", visible: true }] })}>
              <Plus className="h-4 w-4 mr-1" /> Add menu item
            </Button>
          </CardContent>
        </Card>

        {/* Footer */}
        <Card>
          <CardContent className="p-6 space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2"><Anchor className="h-5 w-5 text-secondary" /> Footer</h3>
            <div><Label>Brand name</Label><Input value={footer.brandName} onChange={(e) => setKey("footer", { brandName: e.target.value })} /></div>
            <div><Label>Brand subtitle</Label><Input value={footer.brandSubtitle} onChange={(e) => setKey("footer", { brandSubtitle: e.target.value })} /></div>
            <div><Label>Description</Label><Textarea value={footer.description} onChange={(e) => setKey("footer", { description: e.target.value })} /></div>

            <div className="space-y-2">
              <Label>Phone numbers</Label>
              {footer.phones.map((p, i) => (
                <div key={i} className="flex gap-2">
                  <Input value={p} onChange={(e) => setKey("footer", { phones: footer.phones.map((x, j) => (j === i ? e.target.value : x)) })} />
                  <Button size="icon" variant="ghost" onClick={() => setKey("footer", { phones: footer.phones.filter((_, j) => j !== i) })}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                </div>
              ))}
              <Button variant="outline" size="sm" onClick={() => setKey("footer", { phones: [...footer.phones, ""] })}><Plus className="h-4 w-4 mr-1" /> Add phone</Button>
            </div>

            <div><Label>Email</Label><Input value={footer.email} onChange={(e) => setKey("footer", { email: e.target.value })} /></div>
            <div><Label>Address</Label><Textarea value={footer.address} onChange={(e) => setKey("footer", { address: e.target.value })} /></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div><Label>Facebook URL</Label><Input value={footer.facebook} onChange={(e) => setKey("footer", { facebook: e.target.value })} /></div>
              <div><Label>Instagram URL</Label><Input value={footer.instagram} onChange={(e) => setKey("footer", { instagram: e.target.value })} /></div>
              <div><Label>YouTube URL</Label><Input value={footer.youtube} onChange={(e) => setKey("footer", { youtube: e.target.value })} /></div>
            </div>

            <div className="space-y-2">
              <Label>Services list</Label>
              {footer.services.map((s, i) => (
                <div key={i} className="flex gap-2">
                  <Input value={s} onChange={(e) => setKey("footer", { services: footer.services.map((x, j) => (j === i ? e.target.value : x)) })} />
                  <Button size="icon" variant="ghost" onClick={() => setKey("footer", { services: footer.services.filter((_, j) => j !== i) })}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                </div>
              ))}
              <Button variant="outline" size="sm" onClick={() => setKey("footer", { services: [...footer.services, ""] })}><Plus className="h-4 w-4 mr-1" /> Add service</Button>
            </div>

            <div className="space-y-2">
              <Label>Quick links</Label>
              {footer.quickLinks.map((l, i) => (
                <div key={i} className="flex gap-2">
                  <Input className="w-40" value={l.label} placeholder="Label" onChange={(e) => setKey("footer", { quickLinks: footer.quickLinks.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)) })} />
                  <Input value={l.path} placeholder="/path" onChange={(e) => setKey("footer", { quickLinks: footer.quickLinks.map((x, j) => (j === i ? { ...x, path: e.target.value } : x)) })} />
                  <Button size="icon" variant="ghost" onClick={() => setKey("footer", { quickLinks: footer.quickLinks.filter((_, j) => j !== i) })}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                </div>
              ))}
              <Button variant="outline" size="sm" onClick={() => setKey("footer", { quickLinks: [...footer.quickLinks, { label: "", path: "/" }] })}><Plus className="h-4 w-4 mr-1" /> Add link</Button>
            </div>

            <div><Label>Copyright line</Label><Input value={footer.copyright} onChange={(e) => setKey("footer", { copyright: e.target.value })} /></div>
          </CardContent>
        </Card>

        {/* Contact page */}
        <Card>
          <CardContent className="p-6 space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2"><Mail className="h-5 w-5 text-secondary" /> Contact Page</h3>
            <div><Label>Page title</Label><Input value={contact.title} onChange={(e) => setKey("contact", { title: e.target.value })} /></div>
            <div><Label>Subtitle</Label><Textarea value={contact.subtitle} onChange={(e) => setKey("contact", { subtitle: e.target.value })} /></div>
            <div><Label>Address</Label><Input value={contact.address} onChange={(e) => setKey("contact", { address: e.target.value })} /></div>
            <div><Label>Phone</Label><Input value={contact.phone} onChange={(e) => setKey("contact", { phone: e.target.value })} /></div>
            <div><Label>Email</Label><Input value={contact.email} onChange={(e) => setKey("contact", { email: e.target.value })} /></div>
            <div><Label>Office hours</Label><Input value={contact.hours} onChange={(e) => setKey("contact", { hours: e.target.value })} /></div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SiteContentAdmin;
