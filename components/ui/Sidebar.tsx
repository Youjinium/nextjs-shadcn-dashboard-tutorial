'use client'

import UserItem from "./UserItemCustom"
import {
    Command,
    CommandGroup,
    CommandItem,
    CommandList,
    CommandSeparator,
  } from "@/components/ui/command"
  import { BellIcon, Cookie, CreditCard, Inbox, MessageSquare, Settings, User } from "lucide-react";
import Link from "next/link";




export default function Sidebar() {

    const menuList = [
        {
            group: "General",
            items: [
                {
                    link: "/user",
                    icon: <User />,
                    text: "Profile"
                },
                {
                    link: "/inbox",
                    icon: <Inbox />,
                    text: "Inbox"
                },
                {
                    link: "/credit",
                    icon: <CreditCard />,
                    text: "Billing"
                },
                {
                    link: "/notif",
                    icon: <BellIcon />,
                    text: "Notifications"
                },
            ]
        },
        {
            group: "Settings",
            items: [
                {
                    link: "/settings",
                    icon: <Settings />,
                    text: "General Settings"
                },
                {
                    link: "/privacy",
                    icon: <Cookie />,
                    text: "Privacy"
                },
                {
                    link: "/logs",
                    icon: <MessageSquare />,
                    text: "Logs"
                },
            ]
        }
    ]

    return <div className="fixed flex flex-col gap-4 min-w-[300px] p-4">
        <div>
            <UserItem />
        </div>
        <div className="grow">
        <Command>
        <CommandList>
            {menuList.map((menu: any, key:number) => (
                <CommandGroup key={key} heading={menu.group}>
                    {menu.items.map((option: any, optionKey: number) => (
                        <Link href={option.link} key={optionKey}>
                            <CommandItem className="flex gap-2 cursor-pointer">
                            {option.icon}
                            {option.text}
                            </CommandItem>
                        </Link>
                    ))}
                </CommandGroup>
            ))}
            <CommandSeparator />
        </CommandList>
        </Command>
        </div>
    </div>
}

