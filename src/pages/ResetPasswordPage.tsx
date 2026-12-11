import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import logo from "../assets/logo-putoi.png";
import { Loader2, Eye, EyeOff } from "lucide-react";

export function ResetPasswordPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const token = searchParams.get("token") || "";

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;


    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (newPassword.length < 6 || confirmPassword.length < 6) {
            setError("Password minimal 6 karakter");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("Password dan konfirmasi tidak sama");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/auth/reset-password`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token, newPassword }),
            });

            const data = await res.json();
            if (data.code === "00") {
                setSuccess("Password berhasil diubah. Anda akan diarahkan ke login...");
                setTimeout(() => {
                    navigate("/login");
                }, 2000);
            } else {
                setError(data.message || "Gagal mereset password");
            }
        } catch (err: any) {
            setError(err.message || "Terjadi kesalahan");
        } finally {
            setLoading(false);
        }
    };

    if (!token) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <div className="max-w-sm w-full rounded-2xl bg-white p-8 text-center shadow-xl ring-1 ring-blue-100">
                    <p className="font-semibold text-gray-900">Link tidak valid</p>
                    <p className="mt-2 text-sm text-gray-600">Token tidak ditemukan. Pastikan link reset password benar.</p>
                    <a href="#/" className="mt-6 inline-flex h-11 items-center rounded-md bg-blue-900 px-5 text-sm font-medium text-white hover:bg-blue-800">Kembali ke beranda</a>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 px-4 py-10">
            <div className="w-full sm:max-w-md rounded-2xl bg-white p-8 shadow-xl ring-1 ring-blue-100">
                <a href="#/" className="mx-auto mb-6 block w-fit"><img src={logo} alt="PUTOI-TIK" className="h-10 w-auto" /></a>
                <h1 className="text-2xl text-center text-gray-900">Atur ulang password</h1>
                <p className="mt-2 mb-6 text-center text-sm text-gray-600">Buat password baru minimal 6 karakter.</p>
                <form onSubmit={handleResetPassword} className="space-y-4">
                    <div className="relative">
                        <Label htmlFor="newPassword">Password Baru</Label>
                        <Input
                            id="newPassword"
                            type={showNewPassword ? "text" : "password"}
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            required
                            minLength={6}
                            className="pr-10"
                        />
                        <button
                            type="button"
                            className="absolute right-1 top-[30px] flex h-9 w-9 items-center justify-center text-gray-500 hover:text-gray-800"
                            aria-label={showNewPassword ? "Sembunyikan password" : "Tampilkan password"}
                            onClick={() => setShowNewPassword(prev => !prev)}
                        >
                            {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>

                    <div className="relative">
                        <Label htmlFor="confirmPassword">Konfirmasi Password</Label>
                        <Input
                            id="confirmPassword"
                            type={showConfirmPassword ? "text" : "password"}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            minLength={6}
                            className="pr-10"
                        />
                        <button
                            type="button"
                            className="absolute right-1 top-[30px] flex h-9 w-9 items-center justify-center text-gray-500 hover:text-gray-800"
                            aria-label={showConfirmPassword ? "Sembunyikan password" : "Tampilkan password"}
                            onClick={() => setShowConfirmPassword(prev => !prev)}
                        >
                            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>

                    {error && <div role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}
                    {success && <div role="status" className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">{success}</div>}

                    <Button
                        type="submit"
                        className="h-11 w-full cursor-pointer bg-gradient-to-r from-blue-900 to-blue-600 hover:from-blue-800 hover:to-blue-500"
                        disabled={loading}
                    >
                        {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Memproses...</> : "Reset Password"}
                    </Button>
                </form>
            </div>
        </div>
    );
}
