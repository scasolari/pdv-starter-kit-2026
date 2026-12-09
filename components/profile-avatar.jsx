"use client";

import Link from "next/link.js";
import {Button} from "./ui/button.jsx";
import {Avatar, AvatarFallback, AvatarImage} from "./ui/avatar.jsx";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu.jsx";

/**
 * Reusable profile menu. Pass only the features needed by the place where it
 * is used: a sign-out callback, theme controls, and/or a settings destination.
 */
export function ProfileAvatar({
                                  profile,
                                  onSignOut,
                                  theme,
                                  onThemeChange,
                                  settingsHref,
                                  side = "right",
                                  align = "end",
                                  className,
                              }) {
    const initials = profile?.name?.trim()?.[0] || profile?.email?.trim()?.[0] || "?";
    const hasMenuItems = Boolean(onSignOut || onThemeChange || settingsHref);

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                render={
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className={`rounded-full p-0 ${className ?? ""}`}
                        aria-label="Open profile menu"
                    />
                }
            >
                <Avatar>
                    <AvatarImage
                        src={profile?.image ?? undefined}
                        alt={profile?.name ? `${profile.name} avatar` : "Profile avatar"}
                    />
                    <AvatarFallback>{initials.toUpperCase()}</AvatarFallback>
                </Avatar>
            </DropdownMenuTrigger>
            {hasMenuItems ? (
                <DropdownMenuContent side={side} align={align}>
                    {settingsHref ? (
                        <DropdownMenuItem
                            className="font-semibold text-xs"
                            render={<Link href={settingsHref}/>}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                 fill="none"
                                 stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"
                                 className="lucide lucide-settings preview-icon">
                                <path
                                    d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/>
                                <circle cx="12" cy="12" r="3"/>
                            </svg>
                            Settings
                        </DropdownMenuItem>
                    ) : null}

                    {onThemeChange ? (
                        <DropdownMenuSub>
                            <DropdownMenuSubTrigger className="font-semibold text-xs">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none"
                                     stroke="currentColor" strokeWidth="2.25" strokeLinecap="round"
                                     strokeLinejoin="round"
                                     className="lucide lucide-palette preview-icon">
                                    <path
                                        d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/>
                                    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/>
                                    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/>
                                    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/>
                                    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>
                                </svg>
                                Theme
                            </DropdownMenuSubTrigger>
                            <DropdownMenuSubContent>
                                <DropdownMenuRadioGroup
                                    value={theme ?? "system"}
                                    onValueChange={onThemeChange}
                                >
                                    <DropdownMenuRadioItem value="light" className="font-semibold text-xs">
                                        Light
                                    </DropdownMenuRadioItem>
                                    <DropdownMenuRadioItem value="dark" className="font-semibold text-xs">
                                        Dark
                                    </DropdownMenuRadioItem>
                                    <DropdownMenuRadioItem value="system" className="font-semibold text-xs">
                                        System
                                    </DropdownMenuRadioItem>
                                </DropdownMenuRadioGroup>
                            </DropdownMenuSubContent>
                        </DropdownMenuSub>
                    ) : null}

                    {onSignOut ? (
                        <>
                            {(settingsHref || onThemeChange) ? <DropdownMenuSeparator/> : null}
                            <DropdownMenuItem
                                onClick={onSignOut}
                                className="font-semibold text-xs"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none"
                                     stroke="currentColor" strokeWidth="2.25" strokeLinecap="round"
                                     strokeLinejoin="round"
                                     className="lucide lucide-log-out preview-icon">
                                    <path d="m16 17 5-5-5-5"/>
                                    <path d="M21 12H9"/>
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                                </svg>
                                Log out
                            </DropdownMenuItem>
                        </>
                    ) : null}
                </DropdownMenuContent>
            ) : null}
        </DropdownMenu>
    );
}
