
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CROP_DATA } from '@/lib/constants';
import { cn } from '@/lib/utils';
import {
  Download,
  AlertTriangle,
  CloudSun,
  CloudRain,
  Sun,
  Sprout,
  Tractor,
  Wheat,
  Wind,
  Package,
  Leaf,
  CheckCircle,
  CircleDotDashed,
  Cloudy,
  Droplets,
  Zap,
  LeafyGreen,
  BarChart3,
  Factory,
} from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import React from 'react';
import { LanguageSwitcher } from '@/components/language-switcher';
import { useTranslation } from '@/hooks/use-translation';
import { cropStageDetails, cropTimeline } from '@/lib/paddy-data';

const stageImages: { [key: string]: { src: string; hint: string } } = {
  'Pre-sowing': { src: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=600', hint: 'plowed field' },
  'Sowing': { src: 'https://images.unsplash.com/photo-1492496913980-501348b61469?auto=format&fit=crop&q=80&w=600', hint: 'sowing seeds' },
  'Nursery growth stage': { src: 'https://images.unsplash.com/photo-1523348837708-15d4a09CFac2?auto=format&fit=crop&q=80&w=600', hint: 'rice nursery' },
  'Pre-transplanting stage': { src: 'https://images.unsplash.com/photo-1599454145338-34c4f35817a5?auto=format&fit=crop&q=80&w=600', hint: 'seedling trays' },
  'Transplanting stage': { src: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&q=80&w=600', hint: 'rice transplanting' },
  'Establishment stage': { src: 'https://images.unsplash.com/photo-1459183383436-67990483c03a?auto=format&fit=crop&q=80&w=600', hint: 'young plants' },
  'Vegetative stage': { src: 'https://images.unsplash.com/photo-1542159899-66885b5a401b?auto=format&fit=crop&q=80&w=600', hint: 'green crops' },
  'Tillering stage': { src: 'https://images.unsplash.com/photo-1625246333195-3a7894a7698e?auto=format&fit=crop&q=80&w=600', hint: 'wheat tillers' },
  'Panicle initiation stage': { src: 'https://images.unsplash.com/photo-1596701524335-c13324905382?auto=format&fit=crop&q=80&w=600', hint: 'rice panicle' },
  'Flowering stage': { src: 'https://images.unsplash.com/photo-1587049352851-d8a865528994?auto=format&fit=crop&q=80&w=600', hint: 'rice flowering' },
  'Milking stage': { src: 'https://images.unsplash.com/photo-1545129139-1b33f3692a7a?auto=format&fit=crop&q=80&w=600', hint: 'grain development' },
  'Harvesting stage': { src: 'https://images.unsplash.com/photo-1551893478-693353108c24?auto=format&fit=crop&q=80&w=600', hint: 'rice harvest' },
  'Post harvest stage': { src: 'https://images.unsplash.com/photo-1580975283838-a149f3449552?auto=format&fit=crop&q=80&w=600', hint: 'rice drying' },
};

const DashboardPage: React.FC = () => {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const cropName = searchParams.get('cropName') || 'Paddy';
  const cropStage = searchParams.get('cropStage') || 'Vegetative stage';
  const landArea = Number(searchParams.get('landArea')) || 1;

  const cropInfo = CROP_DATA[cropName as keyof typeof CROP_DATA];
  const cropStages = cropInfo ? cropInfo.stages : [];
  const cropStageIndex = cropStages.indexOf(cropStage);
  const progressValue = cropStages.length > 0 ? (cropStageIndex + 1) * (100 / cropStages.length) : 0;

  const currentTimelineEntry = cropTimeline.find(item => item.Crop_Stage === cropStage);
  const currentStageId = currentTimelineEntry ? currentTimelineEntry.crop_stage_id : 1;

  const futureTimeline = cropTimeline.filter(item => item.crop_stage_id >= currentStageId);
  const uniqueFutureStages = Array.from(new Set(futureTimeline.map(item => item.Crop_Stage)))
    .map(stageName => {
      const stageInfo = cropTimeline.find(s => s.Crop_Stage === stageName)!;
      const activities = cropStageDetails.filter(d => d.Crop_Stage_ID === stageInfo.crop_stage_id);
      return { ...stageInfo, activities };
    });

  const irrigationData = uniqueFutureStages.map(stage => {
    const activities = stage.activities.filter(d => d.Activities.toLowerCase().includes('irrigation') || d.Activities.toLowerCase().includes('watering'));
    return activities.map(activity => ({
      date: `${stage.Month} ${stage.Period}`,
      task: activity.Tasks,
      advisory: activity.Advisories,
    }));
  }).flat();

  const fertilizerData = uniqueFutureStages.map(stage => {
    const activities = stage.activities.filter(d => d.Activities.toLowerCase().includes('nutrient management') || d.Activities.toLowerCase().includes('basal dose'));
    return activities.map(activity => ({
      date: `${stage.Month} ${stage.Period}`,
      task: activity.Tasks,
      advisory: activity.Advisories,
    }));
  }).flat();

  const stageIcons: { [key: string]: React.ReactNode } = {
    'default': <Leaf size={16} />,
    'Sowing': <Sprout size={16} />,
    'Vegetative stage': <Tractor size={16} />,
    'Harvesting stage': <Wheat size={16} />,
  };

  const currentStageImage = stageImages[cropStage] || { src: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=600', hint: 'farm field' };

  const sustainabilityData = [
    { name: 'Methane (Soil)', value: 60, color: '#10b981' },
    { name: 'Fertilizers (N2O)', value: 20, color: '#fbbf24' },
    { name: 'Energy (CO2)', value: 20, color: '#3b82f6' },
  ];

  const totalCarbon = (landArea * 1850).toLocaleString(); // Mock calculation: 1850 kg CO2e per acre for paddy

  const weatherData = [
    { day: 'Today', icon: Sun, temp: '28°C', detail: '65% humidity', color: 'text-yellow-500' },
    { day: 'Tomorrow', icon: CloudSun, temp: '30°C', detail: '60% humidity', color: 'text-yellow-500' },
    { day: 'Dec 20', icon: CloudRain, temp: '26°C', detail: 'Heavy rain', color: 'text-blue-500' },
    { day: 'Dec 21', icon: Cloudy, temp: '25°C', detail: 'Overcast', color: 'text-blue-400' },
    { day: 'Dec 22', icon: Sun, temp: '29°C', detail: 'Sunny', color: 'text-yellow-500' },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-10 border-b bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-2">
              <span className="material-icons text-primary text-3xl">grass</span>
              <span className="text-2xl font-bold">AgroTrack</span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <Link className="hover:text-primary" href="/#home">{t('header.home')}</Link>
              <Link className="hover:text-primary" href="/#about">{t('header.about')}</Link>
              <Link className="hover:text-primary" href="/#services">{t('header.services')}</Link>
              <Link className="hover:text-primary" href="/#faq">{t('header.faq')}</Link>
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

      <main className="flex-grow">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">{t('dashboard.title', { cropName })}</h2>
              <p className="text-muted-foreground">Area: {landArea} Acres</p>
            </div>
            <Button>
              <Download className="mr-2 h-4 w-4" />
              {t('dashboard.downloadButton')}
            </Button>
          </div>

          <div className="mb-8">
            <Card className="shadow-sm border-primary/20 bg-gradient-to-br from-card to-primary/5">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-8 items-center">
                  <div className="flex-1 space-y-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{t('dashboard.currentStage')}</p>
                      <h3 className="text-3xl font-bold text-primary">{t(`CROP_STAGES.${cropStage.replace(/-/g, '_').replace(/ /g, '_')}`, cropStage)}</h3>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-background/50 p-3 rounded-lg border">
                        <p className="text-xs text-muted-foreground">Next Action</p>
                        <p className="font-semibold flex items-center gap-2">
                          <Droplets className="h-4 w-4 text-blue-500" />
                          Irrigation
                        </p>
                      </div>
                      <div className="bg-background/50 p-3 rounded-lg border">
                        <p className="text-xs text-muted-foreground">Est. Footprint</p>
                        <p className="font-semibold flex items-center gap-2">
                          <LeafyGreen className="h-4 w-4 text-green-500" />
                          {totalCarbon} kg CO2e
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Season Progress</span>
                        <span className="font-bold">{Math.round(progressValue)}%</span>
                      </div>
                      <Progress value={progressValue} className="h-3" />
                    </div>
                  </div>
                  
                  <div className="w-full sm:w-1/3 aspect-[4/3] rounded-xl overflow-hidden shadow-lg border-4 border-white">
                    <Image
                      src={currentStageImage.src}
                      alt={cropStage}
                      width={600}
                      height={400}
                      className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="timeline" className="w-full">
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 mb-8 h-auto gap-2 bg-transparent p-0">
              <TabsTrigger value="timeline" className="data-[state=active]:bg-primary data-[state=active]:text-white border h-12">{t('dashboard.tabs.timeline')}</TabsTrigger>
              <TabsTrigger value="irrigation" className="data-[state=active]:bg-primary data-[state=active]:text-white border h-12">{t('dashboard.tabs.irrigation')}</TabsTrigger>
              <TabsTrigger value="fertilizer" className="data-[state=active]:bg-primary data-[state=active]:text-white border h-12">{t('dashboard.tabs.fertilizer')}</TabsTrigger>
              <TabsTrigger value="sustainability" className="data-[state=active]:bg-primary data-[state=active]:text-white border h-12 flex gap-2">
                <LeafyGreen size={16} />
                Footprint
              </TabsTrigger>
              <TabsTrigger value="alerts" className="data-[state=active]:bg-primary data-[state=active]:text-white border h-12">{t('dashboard.tabs.alerts')}</TabsTrigger>
              <TabsTrigger value="weather" className="data-[state=active]:bg-primary data-[state=active]:text-white border h-12">{t('dashboard.tabs.weather')}</TabsTrigger>
            </TabsList>

            <TabsContent value="timeline">
              <div className="relative pl-8 border-l-2 border-primary/20 space-y-8">
                {uniqueFutureStages.map((stageItem, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[41px] top-1 h-10 w-10 rounded-full border-4 border-background bg-primary flex items-center justify-center text-white shadow-sm">
                      {stageIcons[stageItem.Crop_Stage] || stageIcons.default}
                    </div>
                    <Card className="hover:shadow-md transition-shadow">
                      <CardHeader className="py-4 px-6 border-b">
                        <div className="flex justify-between items-center">
                          <CardTitle className="text-xl">{t(`CROP_STAGES.${stageItem.Crop_Stage.replace(/ /g, '_')}`, stageItem.Crop_Stage)}</CardTitle>
                          <span className="text-sm font-medium text-muted-foreground flex items-center gap-1">
                             <CircleDotDashed className="h-4 w-4 animate-spin-slow text-primary" />
                             {stageItem.Month} {stageItem.Period}
                          </span>
                        </div>
                      </CardHeader>
                      <CardContent className="p-0">
                        <Accordion type="multiple" className="w-full">
                          {stageItem.activities.map((activity, aIdx) => (
                            <AccordionItem key={aIdx} value={`act-${idx}-${aIdx}`} className="border-b last:border-0">
                              <AccordionTrigger className="px-6 hover:bg-muted/30 hover:no-underline">
                                <span className="text-left font-semibold">{activity.Activities}: {activity.Tasks}</span>
                              </AccordionTrigger>
                              <AccordionContent className="px-6 pb-6 pt-2 bg-muted/20">
                                <div className="space-y-4">
                                  <div className="bg-white dark:bg-card p-4 rounded-lg border shadow-sm">
                                    <h5 className="text-sm font-bold text-primary mb-1 uppercase">Agricultural Advisory</h5>
                                    <p className="text-muted-foreground leading-relaxed">{activity.Advisories}</p>
                                  </div>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div className="flex items-start gap-2 p-3 rounded-lg border bg-blue-50/50 dark:bg-blue-900/10">
                                      <Zap className="h-4 w-4 text-blue-500 mt-1 shrink-0" />
                                      <p className="text-xs">{activity['Push Message 1']}</p>
                                    </div>
                                    <div className="flex items-start gap-2 p-3 rounded-lg border bg-green-50/50 dark:bg-green-900/10">
                                      <CheckCircle className="h-4 w-4 text-green-500 mt-1 shrink-0" />
                                      <p className="text-xs">{activity['Push message 2']}</p>
                                    </div>
                                  </div>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="sustainability">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-1">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="text-primary" />
                      Emissions Breakdown
                    </CardTitle>
                    <CardDescription>Estimated for {landArea} acres of {cropName}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col items-center">
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={sustainabilityData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {sustainabilityData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="w-full space-y-2 mt-4">
                      {sustainabilityData.map((item) => (
                        <div key={item.name} className="flex justify-between items-center text-sm">
                          <span className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></span>
                            {item.name}
                          </span>
                          <span className="font-bold">{item.value}%</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="lg:col-span-2 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Card className="bg-primary/5 border-primary/20">
                      <CardHeader className="pb-2">
                        <CardDescription>Total CO2 Equivalent</CardDescription>
                        <CardTitle className="text-3xl font-bold text-primary">{totalCarbon} kg</CardTitle>
                      </CardHeader>
                    </Card>
                    <Card className="bg-green-500/5 border-green-500/20">
                      <CardHeader className="pb-2">
                        <CardDescription>Sustainability Score</CardDescription>
                        <CardTitle className="text-3xl font-bold text-green-600">7.2/10</CardTitle>
                      </CardHeader>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-primary">
                        <Sprout />
                        Green Transition Tips
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex gap-4 p-4 rounded-lg border bg-muted/30">
                        <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg h-fit">
                          <Droplets className="text-blue-500 h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-bold mb-1">AWD Irrigation</h4>
                          <p className="text-sm text-muted-foreground">Switch to Alternate Wetting and Drying to reduce methane emissions by up to 30% and save 15% water.</p>
                        </div>
                      </div>
                      <div className="flex gap-4 p-4 rounded-lg border bg-muted/30">
                        <div className="bg-amber-100 dark:bg-amber-900/30 p-2 rounded-lg h-fit">
                          <Factory className="text-amber-500 h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-bold mb-1">Nitrogen Optimization</h4>
                          <p className="text-sm text-muted-foreground">Use Urea Deep Placement (UDP) to improve fertilizer efficiency and reduce nitrous oxide release.</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="irrigation">
              <div className="grid gap-6 md:grid-cols-3">
                {irrigationData.map((item, idx) => (
                  <Card key={idx} className="border-l-4 border-l-blue-500">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between">
                        <p className="text-xs font-bold text-blue-500 uppercase">{item.date}</p>
                        <CloudRain className="h-4 w-4 text-blue-400" />
                      </div>
                      <CardTitle className="text-lg">{item.task}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-snug">{item.advisory}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="fertilizer">
              <div className="grid gap-6 md:grid-cols-2">
                {fertilizerData.map((item, idx) => (
                  <Card key={idx} className="border-l-4 border-l-amber-500">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between">
                        <p className="text-xs font-bold text-amber-500 uppercase">{item.date}</p>
                        <Package className="h-4 w-4 text-amber-400" />
                      </div>
                      <CardTitle className="text-lg">{item.task}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground leading-snug">{item.advisory}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="alerts">
              <Card className="flex flex-col items-center justify-center p-12 text-center bg-muted/50 border-dashed border-2">
                <div className="bg-background p-4 rounded-full shadow-inner mb-4">
                  <Zap className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Coming Soon</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Real-time weather alerts and pest outbreak notifications are under development.
                </p>
              </Card>
            </TabsContent>

            <TabsContent value="weather">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {weatherData.map((day, idx) => (
                  <Card key={idx} className={cn('text-center p-4', idx === 0 && 'bg-primary/5 border-primary/30')}>
                    <p className="font-bold mb-1">{day.day}</p>
                    <day.icon className={cn("h-12 w-12 my-3 mx-auto", day.color)} />
                    <p className="text-2xl font-black">{day.temp}</p>
                    <p className="text-xs text-muted-foreground mt-1">{day.detail}</p>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
