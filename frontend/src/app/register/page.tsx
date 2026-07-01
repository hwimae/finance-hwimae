"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Wallet, AlertCircle, CheckCircle } from "lucide-react"
import { authAPI } from "@/lib/api"
import { handleAPIError, logError } from "@/lib/error-handler"

export default function RegisterPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    if (!success) return

    const timeoutId = window.setTimeout(() => {
      router.push("/login")
    }, 1500)

    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [router, success])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      setError("Vui lòng nhập đầy đủ họ và tên")
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Mật khẩu xác nhận không khớp")
      return
    }

    if (formData.password.length < 8) {
      setError("Mật khẩu phải có ít nhất 8 ký tự")
      return
    }

    setIsLoading(true)

    try {
      await authAPI.register({
        email: formData.email,
        password: formData.password,
        first_name: formData.firstName,
        last_name: formData.lastName,
      })

      setSuccess(true)
    } catch (err: unknown) {
      logError(err, 'RegisterPage.handleSubmit')
      setError(handleAPIError(err, {
        400: "Vui lòng kiểm tra lại email và mật khẩu tối thiểu 8 ký tự",
        409: "Email này đã được đăng ký",
        422: "Vui lòng kiểm tra lại email và mật khẩu tối thiểu 8 ký tự",
      }))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary">
              <Wallet className="w-6 h-6 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">Tạo tài khoản Finance Project</CardTitle>
          <CardDescription>Đăng ký để bắt đầu theo dõi chi tiêu và ngân sách cá nhân</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {error && (
              <div className="flex items-center gap-2 p-3 text-sm text-destructive bg-destructive/10 rounded-lg">
                <AlertCircle className="h-4 w-4" />
                <span>{error}</span>
              </div>
            )}
            {success && (
              <div className="flex items-center gap-2 p-3 text-sm text-green-600 bg-green-500/10 rounded-lg">
                <CheckCircle className="h-4 w-4" />
                <span>Đăng ký thành công. Đang chuyển sang trang đăng nhập...</span>
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">Họ</Label>
                <Input id="firstName" type="text" placeholder="Nguyễn" value={formData.firstName} onChange={handleChange} required disabled={isLoading || success} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Tên</Label>
                <Input id="lastName" type="text" placeholder="Văn A" value={formData.lastName} onChange={handleChange} required disabled={isLoading || success} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="ten@email.com" value={formData.email} onChange={handleChange} required disabled={isLoading || success} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Mật khẩu</Label>
              <Input id="password" type="password" placeholder="Tối thiểu 8 ký tự" value={formData.password} onChange={handleChange} required minLength={8} disabled={isLoading || success} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Xác nhận mật khẩu</Label>
              <Input id="confirmPassword" type="password" placeholder="Nhập lại mật khẩu" value={formData.confirmPassword} onChange={handleChange} required minLength={8} disabled={isLoading || success} />
            </div>
            <Button className="w-full" size="lg" type="submit" disabled={isLoading || success}>
              {isLoading ? "Đang đăng ký..." : success ? "Đăng ký thành công" : "Đăng ký"}
            </Button>
          </CardContent>
        </form>
        <CardFooter className="flex flex-col space-y-4">
          <div className="relative w-full">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-card px-2 text-muted-foreground">Hoặc</span></div>
          </div>
          <p className="text-center text-sm text-muted-foreground">
            Đã có tài khoản? <Link href="/login" className="text-primary font-medium hover:underline">Đăng nhập</Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
