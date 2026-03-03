import { useEffect } from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { useRouter } from 'expo-router';
import * as Linking from 'expo-linking';
import { supabase } from '@/lib/supabase';
import { useThemeContext } from '@/contexts/ThemeContext';

/**
 * Google OAuth / パスワードリセット後のDeep Linkコールバックを処理する画面
 * mellow://auth/callback?access_token=...&refresh_token=... の形式で受け取る
 */
export default function AuthCallback() {
  const router = useRouter();
  const { colors } = useThemeContext();

  useEffect(() => {
    const handleUrl = async (url: string) => {
      // URLからフラグメント（#以降）またはクエリパラメータを取得
      const { queryParams } = Linking.parse(url);

      const accessToken = queryParams?.access_token as string | undefined;
      const refreshToken = queryParams?.refresh_token as string | undefined;

      if (accessToken && refreshToken) {
        const { error } = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        });

        if (!error) {
          router.replace('/');
          return;
        }
      }

      // エラー時もホームへリダイレクト
      router.replace('/');
    };

    // 初回URLを取得
    Linking.getInitialURL().then((url) => {
      if (url) handleUrl(url);
      else router.replace('/');
    });

    // URLの変化を監視
    const subscription = Linking.addEventListener('url', ({ url }) => {
      handleUrl(url);
    });

    return () => subscription.remove();
  }, [router]);

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={{ marginTop: 16, fontSize: 14, color: colors.mutedForeground }}>
        認証処理中...
      </Text>
    </View>
  );
}
