import { Fragment } from "react";
import {Form, FormField, FormItem, FormLabel, FormMessage, FormControl} from '@/app/components/ui/form'
import {Input} from '@/app/components/ui/input'
import {Textarea} from '@/app/components/ui/textarea'
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/app/components/ui/select'
import {useForm} from "react-hook-form";
import {CalendarIcon, Mail, Phone, Send} from "lucide-react";
import {Button} from "@/app/components/ui/button";
import { phones } from "@/app/utils/phone";
import {email} from "@/app/data/email";

export default function Schedule() {
    const form = useForm({

        defaultValues: {
            name: "",
            phone: "",
            email: "",
            address: "",
            zipCode: "",
            serviceType: "",
            maker: "",
            model: "",
            year: "",
            notes: ""
        }

    })

    function onSubmit(data: any) {
        console.log('data submitted');
        console.log(data);
        // Add your submission logic here (e.g., API call)
    }

    return (
        <section className={'relative bg-black text-white py-20 px-5 sm:px-10'}>
            <div className={'bg-white container text-black  px-4 relative mb-5 rounded-md mx-auto'}>
                <div className="p-6 sm:p-12 flex flex-col sm:flex-row gap-4 items-center">
                    <div className="hidden sm:block">
                        <CalendarIcon className="h-10 w-10"/>
                    </div>
                    <div>
                        <h2>Schedule An Service Online | Tire and Auto Rescue</h2>
                        <p>Request on-site help for flat tires, jump starts, gas delivery, or car door unlocking. We’ll
                            confirm by call or email. </p>
                    </div>
                    <div className="flex flex-col gap-3">
                        {/* Include phone number*/}
                        {phones.map((phone, i) => (
                          <Fragment key={phone}>
                            {i > 0 && <span className="font-semibold text-center">or</span>}
                            <Button asChild size="lg" className="bg-primary text-black hover:bg-primary/90 text-lg px-8 py-6">
                                <a href={`tel:${phone.replace(/[\s()-]/g, '')}`}>
                                  <Phone className="mr-2 h-5 w-5"/>
                                  Call Now: {phone}
                                </a>
                            </Button>
                          </Fragment>
                        ))}
                        <Button size="lg" className="bg-primary text-black hover:bg-primary/90 text-lg px-8 py-6">
                            <Mail className="mr-2 h-5 w-5"/>
                            Email {email}
                        </Button>
                    </div>
                </div>
            </div>
            <div className="container mx-auto">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className={'flex flex-col sm:flex-row gap-4'}>
                            <FormField
                                control={form.control}
                                name="name"
                                rules={{
                                    required: "Name is required",
                                    minLength: {value: 2, message: "Name must be at least 2 characters"}
                                }}
                                render={({field}) => {
                                    return <FormItem className={'basis-1/2'}>
                                        <FormLabel>Name *</FormLabel>
                                        <FormControl>
                                            <Input className={'text-black'} type="text"
                                                   placeholder="John Doe" {...field} />
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                }}/>
                            <FormField
                                control={form.control}
                                name="phone"
                                rules={{
                                    required: "Phone number is required",
                                    pattern: {value: /^[\d\s()-]+$/, message: "Please enter a valid phone number"},
                                    minLength: {value: 10, message: "Phone number must be at least 10 digits"}
                                }}
                                render={({field}) => {
                                    return <FormItem className={'basis-1/2'}>
                                        <FormLabel>Phone *</FormLabel>
                                        <FormControl>
                                            <Input className={'text-black'} type="tel"
                                                   placeholder="(555) 123-4567" {...field} />
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                }}/>
                        </div>
                        <div className={'flex flex-col sm:flex-row gap-4'}>
                            <FormField
                                control={form.control}
                                name="email"
                                rules={{
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                        message: "Invalid email address"
                                    }
                                }}
                                render={({field}) => {
                                    return <FormItem className={'basis-1/2'}>
                                        <FormLabel>Email *</FormLabel>
                                        <FormControl>
                                            <Input className={'text-black'} type="email"
                                                   placeholder="john@example.com" {...field} />
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                }}/>

                            <FormField
                                control={form.control}
                                name="address"
                                rules={{
                                    required: "Address is required",
                                    minLength: {value: 5, message: "Please enter your full address"}
                                }}
                                render={({field}) => {
                                    return <FormItem className={'basis-1/2'}>
                                        <FormLabel>Address *</FormLabel>
                                        <FormControl>
                                            <Input className={'text-black'} type="text"
                                                   placeholder="123 Main St, New York, NY" {...field} />
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                }}/>
                        </div>
                        <div className={'flex flex-col sm:flex-row gap-4'}>
                            <FormField
                                control={form.control}
                                name="zipCode"
                                rules={{
                                    required: "ZIP code is required",
                                    pattern: {value: /^\d{5}(-\d{4})?$/, message: "Please enter a valid ZIP code"}
                                }}
                                render={({field}) => {
                                    return <FormItem className={'basis-1/2'}>
                                        <FormLabel>Zip Code *</FormLabel>
                                        <FormControl>
                                            <Input className={'text-black'} type="text"
                                                   placeholder="10001" {...field} />
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                }}/>

                            <FormField
                                control={form.control}
                                name="serviceType"
                                rules={{required: "Please select a service type"}}
                                render={({field}) => {
                                    return <FormItem className={'basis-1/2'}>
                                        <FormLabel>Service Type *</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select a service"/>
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="tire-change">Tire Change</SelectItem>
                                                <SelectItem value="jump-start">Jump Start</SelectItem>
                                                <SelectItem value="lockout">Lockout Service</SelectItem>
                                                <SelectItem value="fuel-delivery">Fuel Delivery</SelectItem>
                                                <SelectItem value="towing">Towing</SelectItem>
                                                <SelectItem value="winch-out">Winch Out</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage/>
                                    </FormItem>
                                }}/>
                        </div>
                        <div>
                            <FormField
                                control={form.control}
                                name="maker"
                                render={({field}) => {
                                    return <FormItem>
                                        <FormLabel>Vehicle Make</FormLabel>
                                        <FormControl>
                                            <Input className={'text-black'} type="text"
                                                   placeholder="Toyota, Honda, Ford, etc." {...field} />
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                }}/>
                        </div>
                        <div className={'flex flex-col sm:flex-row gap-4'}>
                            <FormField
                                control={form.control}
                                name="model"
                                render={({field}) => {
                                    return <FormItem className={'basis-1/2'}>
                                        <FormLabel>Vehicle Model</FormLabel>
                                        <FormControl>
                                            <Input className={'text-black'} type="text"
                                                   placeholder="Camry, Civic, F-150, etc." {...field} />
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                }}/>
                            <FormField
                                control={form.control}
                                name="year"
                                render={({field}) => {
                                    return <FormItem className={'basis-1/2'}>
                                        <FormLabel>Vehicle Year</FormLabel>
                                        <FormControl>
                                            <Input className={'text-black'} type="text" placeholder="2020" {...field} />
                                        </FormControl>
                                        <FormMessage/>
                                    </FormItem>
                                }}/>
                        </div>
                        <FormField
                            control={form.control}
                            name="notes"
                            render={({field}) => {
                                return <FormItem>
                                    <FormLabel>Additional Notes</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Any additional details..." {...field} />
                                    </FormControl>
                                    <FormMessage/>
                                </FormItem>
                            }}/>
                        <Button type="submit" size="lg" className="w-full bg-primary text-black hover:bg-primary/90">
                            <Send className="mr-2 h-5 w-5"/>
                            Schedule
                        </Button>
                    </form>
                </Form>
            </div>
        </section>
    )
}