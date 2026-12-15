import { getCmsSnapshot } from "@/lib/cms/repository";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaffCmsConsole } from "@/components/admin/StaffCmsConsole";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const snapshot = await getCmsSnapshot();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="STAFF CMS (F10)"
          title="Showroom Catalogue & Daily Rate Manager"
          subtitle="Manage daily gold/silver rates, add new designs, or show/hide existing items without developer assistance. Changes persist locally in data/cms-overrides.json (map to Sanity CMS in production)."
        />
        <div className="mt-8">
          <StaffCmsConsole initialSnapshot={snapshot} />
        </div>
      </div>
    </div>
  );
}
