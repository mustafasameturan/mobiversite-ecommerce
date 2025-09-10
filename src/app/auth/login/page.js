import Button from "@/components/ui/Button";
import Link from "@/components/ui/Link";
import Input from "@/components/ui/Input";

export default function Login() {

    return (
        <div className="mx-auto flex min-w-7xl flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        Login to your account
                    </h2>
                </div>
                <form action="#" className="mt-8 space-y-6" method="POST">
                    <input name="remember" type="hidden" value="true" />
                    <div className="rounded-md shadow-sm -space-y-px">
                        <Input
                            type="email"
                            id="email-address"
                            name="email"
                            placeholder="Email address"
                            autoComplete="email"
                            variant="form"
                            width="full"
                            required
                            rounding="top"
                            label="Email address"
                            className="sr-only-label"
                        />
                        <Input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Password"
                            autoComplete="current-password"
                            variant="form"
                            width="full"
                            required
                            rounding="bottom"
                            label="Password"
                            className="sr-only-label"
                        />
                    </div>
                    <div>
                        <Button type="submit" variant="primary" size="full">
                            Login
                        </Button>
                    </div>
                </form>
                <div className="text-sm text-center">
                    <p className="text-gray-600">Don't have an account?
                        <Link href="/auth/register" variant="primary" className="ml-1">
                            Register
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}