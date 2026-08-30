import { useMemo, useState } from "react";
import { Save, Search, Languages } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { appointmentTypeCatalog, departmentCatalog, hospitalServiceCatalog, instructionCatalog, specialtyCatalog, testCatalog, type LocalizationDomain, type LocalizedLabel, type PatientLanguage } from "../../../shared/localization";
import { toast } from "sonner";

const languageFields: PatientLanguage[] = ["English", "Hindi", "Bengali", "Tamil", "Telugu"];
const domainLabels: Record<LocalizationDomain, string> = { departments: "Departments", tests: "Tests", specialties: "Doctor specialties", appointmentTypes: "Appointment types", services: "Hospital services", instructions: "Preparation instructions" };
type EditableEntry = { id: string; labels: LocalizedLabel };
type CatalogState = Record<LocalizationDomain, EditableEntry[]>;
const objectEntries = (source: Record<string, LocalizedLabel>): EditableEntry[] => Object.entries(source).map(([id, labels]) => ({ id, labels: { ...labels } }));
const initialCatalogs: CatalogState = { departments: departmentCatalog.map(item => ({ id: item.id, labels: { ...item.labels } })), tests: objectEntries(testCatalog), specialties: objectEntries(specialtyCatalog), appointmentTypes: objectEntries(appointmentTypeCatalog), services: objectEntries(hospitalServiceCatalog), instructions: objectEntries(instructionCatalog) };

export default function TranslationManagement() {
  const [domain, setDomain] = useState<LocalizationDomain>("departments");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(initialCatalogs.departments[0].id);
  const [catalogs, setCatalogs] = useState<CatalogState>(initialCatalogs);
  const entries = catalogs[domain];
  const filtered = useMemo(() => entries.filter(item => `${item.id} ${Object.values(item.labels).join(" ")}`.toLocaleLowerCase().includes(query.toLocaleLowerCase())), [entries, query]);
  const selected = entries.find(item => item.id === selectedId) || entries[0];
  const changeDomain = (next: LocalizationDomain) => { setDomain(next); setSelectedId(catalogs[next][0]?.id || ""); setQuery(""); };
  const updateLabel = (language: PatientLanguage, value: string) => { if (!selected) return; setCatalogs(current => ({ ...current, [domain]: current[domain].map(item => item.id === selected.id ? { ...item, labels: { ...item.labels, [language]: value } } : item) })); };

  return <Card className="mt-5" data-testid="translation-management"><CardHeader><div className="flex items-start justify-between gap-4"><div><CardTitle className="flex items-center gap-2"><Languages className="h-4 w-4 text-[#40806b]" /> Translation management</CardTitle><p className="mt-1 text-xs text-[#82968c]">Sandbox editor for hospital-approved patient labels. Production persistence and audit approval remain server-enforced.</p></div><Badge className="green-badge">5 languages</Badge></div></CardHeader><CardContent><div className="grid gap-4 lg:grid-cols-[.8fr_1.2fr]"><div className="rounded-2xl border border-[#e0ebe1] bg-[#fbfcf8] p-3"><label className="select-field"><span>Localization domain</span><select value={domain} onChange={event => changeDomain(event.target.value as LocalizationDomain)}>{Object.entries(domainLabels).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label><label className="relative mt-3 block"><Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#94a79d]" /><Input className="pl-9" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search ID or local label" aria-label="Search translations" /></label><div className="mt-3 max-h-72 space-y-1 overflow-auto pr-1">{filtered.map(item => <button key={item.id} onClick={() => setSelectedId(item.id)} className={`w-full rounded-xl px-3 py-2 text-left text-sm transition ${selected?.id === item.id ? "bg-[#e5f2e7] text-[#173d32]" : "text-[#5b756a] hover:bg-white"}`}><strong className="block">{item.id}</strong><span className="block truncate text-xs">{item.labels.English}</span></button>)}{filtered.length === 0 && <p className="px-3 py-5 text-center text-xs text-[#82968c]">No matching labels.</p>}</div></div><div>{selected ? <><div className="mb-3 flex items-center justify-between gap-3"><div><p className="text-xs uppercase tracking-[.14em] text-[#82968c]">Stable {domainLabels[domain].toLowerCase()} ID</p><strong className="text-[#173d32]">{selected.id}</strong></div><Button className="primary-button" size="sm" onClick={() => toast.success("Translation draft saved in this synthetic Admin workspace.")}><Save className="h-4 w-4" /> Save draft</Button></div><div className="grid gap-3 sm:grid-cols-2">{languageFields.map(language => <label key={language} className="space-y-1"><span className="text-xs font-semibold text-[#5b756a]">{language}</span><Input value={selected.labels[language]} onChange={event => updateLabel(language, event.target.value)} aria-label={`${language} translation for ${selected.id}`} /></label>)}</div></> : <p className="rounded-xl bg-[#fbfcf8] p-6 text-sm text-[#82968c]">No labels are available for this domain.</p>}<div className="mt-4 rounded-xl bg-[#f5f1e5] p-3 text-xs leading-5 text-[#746744]"><strong>Translation governance:</strong> patient-facing labels use the selected language with English fallback only when a translation is genuinely unavailable. Internal IDs remain stable for appointments, search, reporting, and future database persistence.</div></div></div></CardContent></Card>;
}
