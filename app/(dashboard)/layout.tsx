// app/(dashboard)/layout.tsx
import Navbar from "@/components/Navbar";
import AuthWrapper from "@/components/AuthWrapper";

export default function DashboardLayout({
                                            children,
                                        }: {
    children: React.ReactNode;
}) {
    return (
        <AuthWrapper>
            <div>
                <>
                    <Navbar />
                    {children}
                </>
            </div>
        </AuthWrapper>
    );
}