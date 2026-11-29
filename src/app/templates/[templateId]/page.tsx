import { notFound } from 'next/navigation';
import { PuckPageRenderer } from '@/features/puck/components/PuckPageRenderer';
import { fetchTemplateById, getTemplates } from '@/lib/template-service';

interface TemplatePageProps {
  params: Promise<{
    templateId: string;
  }>;
}

export function generateStaticParams() {
  return getTemplates().map((template) => ({
    templateId: template.id,
  }));
}

export default async function TemplatePage({ params }: TemplatePageProps) {
  const { templateId } = await params;
  const template = await fetchTemplateById(templateId);

  if (!template) {
    notFound();
  }

  return <PuckPageRenderer data={template.puckData} themeStyles={template.themeStyles} />;
}
