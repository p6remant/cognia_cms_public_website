import { TemplateSelectionSection } from '@/features/templates/components/TemplateSelectionSection';
import { fetchTemplates } from '@/lib/template-service';

export default async function HomePage() {
  const templates = await fetchTemplates();

  return <TemplateSelectionSection templates={templates} />;
}
