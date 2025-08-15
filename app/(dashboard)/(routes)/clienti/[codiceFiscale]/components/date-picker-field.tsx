"use client"
import * as z from "zod"
import {Control, FieldValues, Path, useController, UseControllerProps} from "react-hook-form";
import {useState} from "react";
import {FormControl, FormItem, FormLabel} from "@/components/ui/form";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover";
import {Button} from "@/components/ui/button";
import {cn} from "@/lib/utils";
import {format} from "date-fns";
import {it} from "date-fns/locale";
import {CalendarIcon} from "lucide-react";
import {Calendar} from "@/components/ui/calendar";



interface DatePickerFieldProps<TFieldValues extends FieldValues>{
    control: Control<TFieldValues>
    name: Path<TFieldValues>
    label: string;
}
export function DatePickerField<TFieldValues extends FieldValues>({name,control,label}: DatePickerFieldProps<TFieldValues>) {
    const [open, setOpen] = useState(false);
    const {field}= useController({name,control});
    return(
        <FormItem className="felx flex-col">
            <FormLabel>{label}</FormLabel>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <FormControl>
                        <Button
                            variant="outline"
                            className={cn("w-full pl-3 text-left font-normal",!field.value && "text-muted-foreground")}
                        >
                            {field.value ? (
                                format(field.value,"PPP", {locale: it})
                            ): (
                                <span>Seleziona una data</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                    </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        mode="single"
                        captionLayout="dropdown"
                        selected={field.value}
                        onSelect={(date)=>{
                            field.onChange(date);
                            setOpen(false);
                        }}
                        locale={it}

                    />
                </PopoverContent>
            </Popover>
        </FormItem>
    )

}