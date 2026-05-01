import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient, type CookieOptions } from '@supabase/ssr';

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const url = req.nextUrl;

  if (!url.pathname.startsWith('/admin') || url.pathname.startsWith('/admin/login')) {
    return res;
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return req.cookies.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          res.cookies.set({ name, value, ...options });
        },
        remove(name: string, options: CookieOptions) {
          res.cookies.set({ name, value: '', ...options });
        }
      }
    }
  );

  const { data } = await supabase.auth.getUser();
  if (!data.user) {
    const redirect = url.clone();
    redirect.pathname = '/admin/login';
    redirect.searchParams.set('next', url.pathname);
    return NextResponse.redirect(redirect);
  }
  return res;
}

export const config = { matcher: ['/admin/:path*'] };
