'use client';

import { useRouter, useParams } from 'next/navigation';
import { authService } from '@/services/auth.service';

const LogoutButton = () => {
  const router = useRouter();
  const { lang } = useParams();

  const handleLogout = async () => {
    try {
      // 1. نبلغ السيرفر إننا طالعين (عشان يحذف التوكن من عنده)
      await authService.logout();
    } catch (error) {
      console.error("Logout failed on server, but we will clear local data anyway");
    } finally {
      // 2. أهم خطوة: تنظيف الـ LocalStorage تماماً
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      // 3. توجيه المستخدم لصفحة تسجيل الدخول
      router.push(`/${lang}/login`);
      
      // اختياري: عمل Refresh للتأكد من مسح أي State معلق
      router.refresh();
    }
  };

  return (
    <button 
      onClick={handleLogout}
      className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all"
    >
      Logout
    </button>
  );
};
export default LogoutButton;