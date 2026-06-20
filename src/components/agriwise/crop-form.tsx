
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Calendar as CalendarIcon,
  Sprout,
  Leaf,
  Tractor,
  Wheat,
  Wind,
  Package,
  Map,
} from 'lucide-react';
import { CROP_NAMES, CROP_DATA } from '@/lib/constants';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Progress } from '../ui/progress';
import { formSchema } from '@/lib/schemas';
import { cn } from '@/lib/utils';
import { Input } from '../ui/input';
import { useTranslation } from '@/hooks/use-translation';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar } from '../ui/calendar';
import { format } from 'date-fns';

export function CropForm() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { t } = useTranslation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cropName: '',
      seedVariety: '',
      cropStage: '',
      landArea: '1',
    },
  });

  const selectedCropName = form.watch('cropName');
  const cropStages = selectedCropName
    ? CROP_DATA[selectedCropName as keyof typeof CROP_DATA].stages
    : [];

  useEffect(() => {
    if (selectedCropName) {
      form.setValue('cropStage', '');
    }
  }, [selectedCropName, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const params = new URLSearchParams({
        ...values,
        sowingDate: values.sowingDate.toISOString(),
    });
    router.push(`/dashboard?${params.toString()}`);
  }

  const selectedCropStage = form.watch('cropStage');
  const cropStageIndex = cropStages.indexOf(selectedCropStage);
  const progressValue =
    cropStages.length > 0
      ? (cropStageIndex + 1) * (100 / cropStages.length)
      : 0;

  const stageIcons: { [key: string]: React.ReactNode } = {
    default: <Leaf size={16} />,
    Sowing: <Sprout size={16} />,
    'Vegetative stage': <Tractor size={16} />,
    'Harvest stage': <Wheat size={16} />,
  };

  return (
    <div className="bg-card p-6 sm:p-8 rounded-xl shadow-sm space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="cropName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('agriwise.form.cropName.label')}</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={t('agriwise.form.cropName.placeholder')} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {CROP_NAMES.map(crop => (
                        <SelectItem key={crop} value={crop}>
                          {t(`CROP_NAMES.${crop}`, crop)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="seedVariety"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('agriwise.form.seedVariety.label')}</FormLabel>
                  <FormControl>
                    <Input placeholder={t('agriwise.form.seedVariety.placeholder')} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="sowingDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>{t('agriwise.form.sowingDate.label', 'Sowing Date')}</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? format(field.value, "PPP") : <span>{t('agriwise.form.sowingDate.placeholder', 'Pick a date')}</span>}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="landArea"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('agriwise.form.landArea.label', 'Land Area (Acres)')}</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input type="number" step="0.1" placeholder="e.g., 2.5" className="pl-9" {...field} />
                      <Map className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="cropStage"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('agriwise.form.cropStage.label')}</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  disabled={!selectedCropName}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder={t('agriwise.form.cropStage.placeholder')} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {cropStages.map(stage => (
                      <SelectItem key={stage} value={stage}>
                        {t(`CROP_STAGES.${stage.replace(/-/g, '_').replace(/ /g, '_')}`, stage)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {selectedCropName && (
                  <div className="relative pt-4">
                    <Progress value={progressValue} className="h-2 mb-2" />
                    <div className="flex justify-between text-xs text-muted-foreground mt-3">
                      {cropStages.map((stage, index) => (
                        <div key={stage} className="text-center flex flex-col items-center w-full">
                          <span className={cn('text-lg', index <= cropStageIndex ? 'text-primary' : 'text-muted-foreground')}>
                            {stageIcons[stage] || stageIcons.default}
                          </span>
                          <span className={cn('text-xs mt-1', index <= cropStageIndex ? 'font-bold text-primary' : 'text-muted-foreground')}>
                            {t(`CROP_STAGES.${stage.replace(/-/g, '_').replace(/ /g, '_')}`, stage)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="pt-4">
            <Button type="submit" className="w-full" disabled={isLoading}>
              <CalendarIcon className="mr-2" />
              {isLoading ? t('agriwise.form.submitButton.loading') : t('agriwise.form.submitButton.default')}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
