import {Form, FormField, FormItem, FormLabel, FormMessage, FormControl} from '@/app/components/ui/form'
import {Input} from '@/app/components/ui/input'
import {Textarea} from '@/app/components/ui/textarea'
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/app/components/ui/select'
import {useForm} from "react-hook-form";
import {CalendarIcon} from "lucide-react";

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
    return (
        <section className={'relative bg-black text-white py-20 px-5 sm:px-10'}>
            <div className={'bg-white container text-black  px-4 relative mb-5 rounded-md mx-auto'}>
                <div className="max-w-3xl p-6 sm:p-12 flex flex-row gap-4 items-center">
                    <div className="hidden sm:block">
                        <CalendarIcon className="h-10 w-10"/>
                    </div>
                    <div>
                        <h2>Schedule An Service Online | Tire and Auto Rescue</h2>
                        <p>Request on-site help for flat tires, jump starts, gas delivery, or car door unlocking. We’ll
                            confirm by call or email. </p>
                    </div>
                </div>
            </div>
            <div className="container mx-auto">
                <Form {...form}>
                    <div className={' flex flex-col sm:flex-row gap-4'}>
                        <FormField
                            control={form.control}
                            name="name"
                            render={({field}) => {
                                return <FormItem className={'basis-1/2'}>
                                    <FormLabel>Name</FormLabel>
                                    <FormControl>
                                        <Input className={'text-black'} type="text" placeholder="John Doe" {...field} />
                                    </FormControl>
                                    <FormMessage/>
                                </FormItem>
                            }}/>
                        <FormField
                            control={form.control}
                            name="phone"
                            render={({field}) => {
                                return <FormItem className={'basis-1/2'}>
                                    <FormLabel>Phone</FormLabel>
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
                            render={({field}) => {
                                return <FormItem className={'basis-1/2'}>
                                    <FormLabel>Email</FormLabel>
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
                            render={({field}) => {
                                return <FormItem className={'basis-1/2'}>
                                    <FormLabel>Address</FormLabel>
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
                            render={({field}) => {
                                return <FormItem className={'basis-1/2'}>
                                    <FormLabel>Zip Code</FormLabel>
                                    <FormControl>
                                        <Input className={'text-black'} type="text" placeholder="10001" {...field} />
                                    </FormControl>
                                    <FormMessage/>
                                </FormItem>
                            }}/>

                        <FormField
                            control={form.control}
                            name="serviceType"
                            render={({field}) => {
                                return <FormItem className={'basis-1/2'}>
                                    <FormLabel>Service Type</FormLabel>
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
                </Form>


            </div>
        </section>
    )
}