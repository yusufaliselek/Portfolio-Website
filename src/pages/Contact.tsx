import React, { useState } from 'react';
import Content from '../components/Content';
import { PulseLoader } from 'react-spinners';
import { Toast } from '../components/Toast';
import axios from "axios";
import SectionContainer from '../components/cyberpunk/SectionContainer';
import NeonButton from '../components/cyberpunk/NeonButton';

type formParamType = {
    name: string,
    email: string,
    message: string
}

type formInfoKey = keyof formParamType

const inputItems: { id: formInfoKey, label: string }[] = [
    {
        id: "name",
        label: "Name",
    },
    {
        id: "email",
        label: "Email",
    },
    {
        id: "message",
        label: "Message",
    }
]

const formClear: formParamType = {
    name: "",
    email: "",
    message: ""
}

const Contact = () => {

    const [form, setForm] = useState<formParamType>(formClear)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.id]: e.target.value })
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        setIsLoading(true)
        e.preventDefault()

        axios.post("https://formspree.io/f/xbjvlyvn", form)
            .then(res => {
                console.log(res)
                setIsLoading(false)
                Toast.fire({
                    icon: "success",
                    title: "Message sent successfully!"
                })
                setForm(formClear)
            }).catch(err => {
                console.log(err)
                setIsLoading(false)
                Toast.fire({
                    icon: "error",
                    title: "Message could not be sent!"
                })
            })
    }


    return (
        <Content pageName="Contact" content={
            <SectionContainer title="Contact Me" className="py-20" id="contact-section">
                <div className='w-full flex justify-center items-center'>
                    <div className='
                        bg-background-elevated 
                        border border-ui-border 
                        max-w-2xl 
                        w-full
                        p-8 md:p-12
                        font-mono
                        relative
                        overflow-hidden
                        hover:border-ui-borderNeon
                        transition-all duration-300
                        shadow-[0_0_20px_rgba(122,0,255,0.08)]
                    '>
                        {/* Animated background gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/3 via-transparent to-neon-cyan/3 opacity-30 pointer-events-none" />
                        
                        <div className="relative z-10">
                            <h2 className='text-3xl md:text-4xl mb-8 text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-pink/80 to-neon-cyan/80'>
                                Get In Touch
                            </h2>
                            <form onSubmit={handleSubmit} className='w-full flex flex-col gap-6'>
                                {
                                    Array.from(inputItems).map((item, index) => {
                                        return (
                                            <div className='flex flex-col gap-2' key={index}>
                                                <label 
                                                    htmlFor={item.id} 
                                                    className='font-semibold text-lg text-neon-cyan/80'
                                                >
                                                    {item.label}
                                                </label>
                                                {
                                                    item.id === "message" ?
                                                        <textarea 
                                                            id={item.id} 
                                                            onChange={handleChange} 
                                                            value={form[item.id]} 
                                                            rows={6}
                                                            className='
                                                                w-full
                                                                bg-background-secondary
                                                                border-2 
                                                                border-ui-border 
                                                                p-4
                                                                text-text-DEFAULT
                                                                font-mono
                                                                focus:outline-none 
                                                                focus:border-ui-borderNeon
                                                                focus:shadow-[0_0_12px_rgba(122,0,255,0.25)]
                                                                transition-all duration-300
                                                                resize-none
                                                            ' 
                                                            required 
                                                        />
                                                        :
                                                        <input 
                                                            type={item.id === "email" ? "email" : "text"}
                                                            id={item.id} 
                                                            onChange={handleChange} 
                                                            value={form[item.id]}
                                                            className='
                                                                w-full
                                                                bg-background-secondary
                                                                border-2 
                                                                border-ui-border 
                                                                p-4
                                                                text-text-DEFAULT
                                                                font-mono
                                                                focus:outline-none 
                                                                focus:border-ui-borderNeon
                                                                focus:shadow-[0_0_12px_rgba(122,0,255,0.25)]
                                                                transition-all duration-300
                                                            ' 
                                                            required 
                                                        />
                                                }
                                            </div>
                                        )
                                    })
                                }
                                <div className="flex justify-center mt-4">
                                    <NeonButton 
                                        type="submit" 
                                        variant="pink"
                                        disabled={isLoading}
                                        className="w-full sm:w-auto min-w-[150px]"
                                    >
                                        {
                                            isLoading ?
                                                <span className="flex items-center justify-center gap-2">
                                                    <PulseLoader color="#FF00C8" size={5} speedMultiplier={0.5} />
                                                    <span>Sending...</span>
                                                </span>
                                                :
                                                "Send Message"
                                        }
                                    </NeonButton>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </SectionContainer>
        } />
    )
}

export default Contact