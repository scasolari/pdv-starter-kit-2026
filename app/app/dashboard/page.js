import {AppProfileAvatar} from "../../../components/app-profile-avatar.jsx";

export default function DashboardPage() {
    return <>
        <AppProfileAvatar />
        <div className="ml-[60px] h-[56px] flex items-center">
            <h3 className="font-semibold text-sm">Dashboard</h3>
        </div>
    </>
}
