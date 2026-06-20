
'use client';

import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Copy } from 'lucide-react';
import Link from 'next/link';
import { LanguageSwitcher } from '@/components/language-switcher';
import { useTranslation } from '@/hooks/use-translation';

const CodeBlock = ({ code, language = 'bash' }: { code: string, language?: string }) => {
  const { t } = useTranslation();
  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
  };

  return (
    <div className="relative my-4 rounded-lg bg-gray-900 text-white font-mono text-sm">
      <div className="absolute top-2 right-2">
        <Button variant="ghost" size="icon" onClick={copyToClipboard} className="text-gray-400 hover:text-white hover:bg-gray-700">
          <Copy className="h-4 w-4" />
        </Button>
      </div>
      <pre className="p-4 overflow-x-auto"><code className={`language-${language}`}>{code}</code></pre>
    </div>
  );
};

export default function ExploreApisPage() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
       <header className="sticky top-0 z-10 bg-card/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-2">
              <span className="material-icons text-primary text-3xl">grass</span>
              <span className="text-2xl font-bold">AgroTrack</span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <Link className="hover:text-primary" href="/#home">
                {t('header.home')}
              </Link>
              <Link className="hover:text-primary" href="/#about">
                {t('header.about')}
              </Link>
              <Link className="hover:text-primary" href="/#services">
                {t('header.services')}
              </Link>
              <Link className="hover:text-primary" href="/#faq">
                {t('header.faq')}
              </Link>
            </nav>
            <div className="flex items-center gap-4">
              <Link href="/#contact">
                <button className="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-700">
                  {t('header.contact')}
                </button>
              </Link>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="max-w-4xl mx-auto prose prose-neutral dark:prose-invert">
          <div className="mb-12 border-b pb-8">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{t('apiDocs.mainTitle')}</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              {t('apiDocs.intro')}
            </p>
          </div>

          <section id="getting-started" className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">{t('apiDocs.gettingStarted.title')}</h2>
            
            <div>
              <h3 className="text-xl font-semibold text-foreground">{t('apiDocs.gettingStarted.step1.title')}</h3>
              <p>{t('apiDocs.gettingStarted.step1.description')} <Link href="#">{t('apiDocs.gettingStarted.step1.link')}</Link></p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-foreground">{t('apiDocs.gettingStarted.step2.title')}</h3>
              <p>{t('apiDocs.gettingStarted.step2.description')}</p>
              <CodeBlock code={`curl "https://api.agrotrack.com/v1/crop-calendar?crop=wheat&lat=38.5&lon=-98.0" \\ \n  -H "X-API-KEY: ${t('apiDocs.yourApiKey')}"`} />
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground">{t('apiDocs.gettingStarted.step3.title')}</h3>
              <p>{t('apiDocs.gettingStarted.step3.description')}</p>
              <CodeBlock language="json" code={JSON.stringify({
                crop: "wheat",
                location: { lat: 38.5, lon: -98.0 },
                calendar: [
                  { stage: "planting", start_date: "2024-09-15", end_date: "2024-10-05" },
                  { stage: "harvesting", start_date: "2025-06-20", end_date: "2025-07-10" }
                ]
              }, null, 2)} />
            </div>
          </section>

          <section id="authentication" className="mt-16 space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">{t('apiDocs.authentication.title')}</h2>
            <p>{t('apiDocs.authentication.description1')}</p>
            <p>{t('apiDocs.authentication.description2')}</p>
            <CodeBlock code={`# ${t('apiDocs.authentication.exampleComment')}\ncurl "https://api.agrotrack.com/v1/..." \\ \n  -H "X-API-KEY: ${t('apiDocs.yourApiKey')}"`} />
          </section>

          <section id="endpoints" className="mt-16 space-y-8">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">{t('apiDocs.endpoints.title')}</h2>
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-foreground flex items-center gap-4">
                <span className="text-sm font-bold bg-green-600 text-white px-2 py-1 rounded">GET</span>
                <span>/v1/crop-calendar</span>
              </h3>
              <p>{t('apiDocs.endpoints.cropCalendar.description')}</p>
              
              <h4 className="text-xl font-semibold">{t('apiDocs.endpoints.queryParams.title')}</h4>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t('apiDocs.endpoints.queryParams.table.parameter')}</TableHead>
                      <TableHead>{t('apiDocs.endpoints.queryParams.table.type')}</TableHead>
                      <TableHead>{t('apiDocs.endpoints.queryParams.table.required')}</TableHead>
                      <TableHead>{t('apiDocs.endpoints.queryParams.table.description')}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell><code className="bg-muted text-foreground px-1 py-0.5 rounded">crop</code></TableCell>
                      <TableCell>{t('apiDocs.endpoints.queryParams.table.string')}</TableCell>
                      <TableCell>{t('apiDocs.endpoints.queryParams.table.yes')}</TableCell>
                      <TableCell>{t('apiDocs.endpoints.cropCalendar.params.crop')}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><code className="bg-muted text-foreground px-1 py-0.5 rounded">lat</code></TableCell>
                      <TableCell>{t('apiDocs.endpoints.queryParams.table.float')}</TableCell>
                      <TableCell>{t('apiDocs.endpoints.queryParams.table.yes')}</TableCell>
                      <TableCell>{t('apiDocs.endpoints.cropCalendar.params.lat')}</TableCell>
                    </TableRow>
                     <TableRow>
                      <TableCell><code className="bg-muted text-foreground px-1 py-0.5 rounded">lon</code></TableCell>
                      <TableCell>{t('apiDocs.endpoints.queryParams.table.float')}</TableCell>
                      <TableCell>{t('apiDocs.endpoints.queryParams.table.yes')}</TableCell>
                      <TableCell>{t('apiDocs.endpoints.cropCalendar.params.lon')}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              <h4 className="text-xl font-semibold">{t('apiDocs.endpoints.exampleResponse.title')}</h4>
              <p>{t('apiDocs.endpoints.exampleResponse.description')}</p>
              <CodeBlock language="json" code={JSON.stringify({
                crop: "wheat",
                location: { lat: 40.71, lon: -74.00 },
                calendar: [
                  { stage: "planting", stage_name: "Planting", start_date: "2024-09-15", end_date: "2024-10-05" },
                  { stage: "vegetative_growth", stage_name: "Vegetative Growth", start_date: "2024-10-06", end_date: "2025-05-20" },
                  { stage: "harvesting", stage_name: "Harvesting", start_date: "2025-06-20", end_date: "2025-07-10" }
                ]
              }, null, 2)} />
            </div>
          </section>

          <section id="rate-limiting" className="mt-16 space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">{t('apiDocs.rateLimiting.title')}</h2>
            <p>{t('apiDocs.rateLimiting.description')}</p>
            <ul className="list-disc list-inside space-y-2">
              <li><code className="bg-muted text-foreground px-1 py-0.5 rounded">X-RateLimit-Limit</code>: {t('apiDocs.rateLimiting.limit')}</li>
              <li><code className="bg-muted text-foreground px-1 py-0.5 rounded">X-RateLimit-Remaining</code>: {t('apiDocs.rateLimiting.remaining')}</li>
              <li><code className="bg-muted text-foreground px-1 py-0.5 rounded">X-RateLimit-Reset</code>: {t('apiDocs.rateLimiting.reset')}</li>
            </ul>
          </section>

          <section id="error-handling" className="mt-16 space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">{t('apiDocs.errorHandling.title')}</h2>
            <p>{t('apiDocs.errorHandling.description')}</p>
            <div className="overflow-x-auto">
              <Table>
                 <TableHeader>
                    <TableRow>
                      <TableHead>{t('apiDocs.errorHandling.table.statusCode')}</TableHead>
                      <TableHead>{t('apiDocs.errorHandling.table.meaning')}</TableHead>
                      <TableHead>{t('apiDocs.errorHandling.table.description')}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell><code className="bg-muted text-foreground px-1 py-0.5 rounded">400 Bad Request</code></TableCell>
                      <TableCell>{t('apiDocs.errorHandling.errors.e400.meaning')}</TableCell>
                      <TableCell>{t('apiDocs.errorHandling.errors.e400.description')}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><code className="bg-muted text-foreground px-1 py-0.5 rounded">401 Unauthorized</code></TableCell>
                      <TableCell>{t('apiDocs.errorHandling.errors.e401.meaning')}</TableCell>
                      <TableCell>{t('apiDocs.errorHandling.errors.e401.description')}</TableCell>
                    </TableRow>
                     <TableRow>
                      <TableCell><code className="bg-muted text-foreground px-1 py-0.5 rounded">404 Not Found</code></TableCell>
                      <TableCell>{t('apiDocs.errorHandling.errors.e404.meaning')}</TableCell>
                      <TableCell>{t('apiDocs.errorHandling.errors.e404.description')}</TableCell>
                    </TableRow>
                     <TableRow>
                      <TableCell><code className="bg-muted text-foreground px-1 py-0.5 rounded">429 Too Many Requests</code></TableCell>
                      <TableCell>{t('apiDocs.errorHandling.errors.e429.meaning')}</TableCell>
                      <TableCell>{t('apiDocs.errorHandling.errors.e429.description')}</TableCell>
                    </TableRow>
                     <TableRow>
                      <TableCell><code className="bg-muted text-foreground px-1 py-0.5 rounded">500 Internal Server Error</code></TableCell>
                      <TableCell>{t('apiDocs.errorHandling.errors.e500.meaning')}</TableCell>
                      <TableCell>{t('apiDocs.errorHandling.errors.e500.description')}</TableCell>
                    </TableRow>
                  </TableBody>
              </Table>
            </div>
            <h4 className="text-xl font-semibold">{t('apiDocs.errorHandling.errorResponseBody.title')}</h4>
            <CodeBlock language="json" code={JSON.stringify({
              error: {
                code: "invalid_parameter",
                message: "The 'crop' parameter must be a non-empty string.",
                param: "crop"
              }
            }, null, 2)} />
          </section>

          <section id="changelog" className="mt-16 space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">{t('apiDocs.changelog.title')}</h2>
            <p>{t('apiDocs.changelog.description')}</p>
          </section>
        </div>
      </main>
    </div>
  );
}
