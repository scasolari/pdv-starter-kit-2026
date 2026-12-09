"use client";

import {useTheme} from "next-themes";
import {signOutUser} from "../app/actions/auth.js";
import {useAppSelector} from "../lib/hooks.js";
import {ProfileAvatar} from "./profile-avatar.jsx";
import Link from "next/link";

/** Connects the reusable profile menu to this app's Redux, theme, and auth setup. */
export function AppProfileAvatar() {
    const profile = useAppSelector((state) => state.profile);
    const {theme, setTheme} = useTheme();

    return <>
        <div className="fixed top-0 left-0">
            <div className="p-3 flex flex-col items-center">
                <ProfileAvatar
                    profile={profile}
                    onSignOut={signOutUser}
                    theme={theme}
                    onThemeChange={setTheme}
                    settingsHref="/app/settings"
                />
            </div>
            <ul className="px-3 flex flex-col items-center">
                <li className="flex items-center" >
                    <Link href="/app/dashboard"
                          className="flex items-center p-1 rounded-sm hover:bg-blue-100 dark:hover:bg-muted"
                          variant="ghost" size="sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                             className="lucide lucide-layout-grid-plus preview-icon">
                            <path d="M15 18h6"/>
                            <path d="M18 15v6"/>
                            <rect x="14" y="3" width="7" height="7" rx="1"/>
                            <rect x="3" y="14" width="7" height="7" rx="1"/>
                            <rect x="3" y="3" width="7" height="7" rx="1"/>
                        </svg>
                    </Link>
                </li>
                <li className="flex items-center">
                    <Link href="/app/settings"
                          className="flex items-center p-1 rounded-sm hover:bg-blue-100 dark:hover:bg-muted"
                          variant="ghost" size="sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"
                             className="lucide lucide-settings preview-icon">
                            <path
                                d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/>
                            <circle cx="12" cy="12" r="3"/>
                        </svg>
                    </Link>
                </li>
            </ul>
        </div>
    </>
}
