import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { MotiView } from 'moti';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/contexts/AuthContext';
import { useTaskContext } from '@/contexts/TaskContext';
import { useThemeContext } from '@/contexts/ThemeContext';
import { Switch } from '@/components/ui/Switch';
import { supabase } from '@/lib/supabase';

type ThemeOption = 'light' | 'dark' | 'system';

export function SettingsScreen() {
  const { user, signOut } = useAuth();
  const { setCurrentStep } = useTaskContext();
  const { theme, setTheme, isDark, colors } = useThemeContext();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleSignOut = () => {
    Alert.alert('ログアウト', 'ログアウトしますか？', [
      { text: 'キャンセル', style: 'cancel' },
      { text: 'ログアウト', style: 'destructive', onPress: signOut },
    ]);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'アカウントを削除',
      'アカウントを削除すると、すべてのデータが完全に削除されます。この操作は取り消せません。',
      [
        { text: 'キャンセル', style: 'cancel' },
        {
          text: '削除する',
          style: 'destructive',
          onPress: async () => {
            setIsDeleting(true);
            try {
              const { error } = await supabase.functions.invoke('delete-account');
              if (error) throw error;
              await signOut();
            } catch {
              Alert.alert('エラー', 'アカウントの削除に失敗しました。もう一度お試しください。');
            } finally {
              setIsDeleting(false);
            }
          },
        },
      ]
    );
  };

  const themeOptions: { value: ThemeOption; label: string; icon: string }[] = [
    { value: 'light', label: 'ライト', icon: 'sunny' },
    { value: 'dark', label: 'ダーク', icon: 'moon' },
    { value: 'system', label: 'システム', icon: 'phone-portrait' },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        }}
      >
        <TouchableOpacity onPress={() => setCurrentStep('home')} style={{ marginRight: 12 }}>
          <Ionicons name="arrow-back" size={24} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: '600', color: colors.foreground }}>
          設定
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, gap: 20 }}>
        {/* Account section */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          style={{
            backgroundColor: colors.card,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: colors.border,
            overflow: 'hidden',
          }}
        >
          <Text style={{ fontSize: 13, fontWeight: '600', color: colors.mutedForeground, padding: 16, paddingBottom: 8 }}>
            アカウント
          </Text>
          <View
            style={{
              paddingHorizontal: 16,
              paddingVertical: 12,
              borderBottomWidth: 1,
              borderBottomColor: colors.border,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: colors.primary + '22',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name="person" size={20} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 14, fontWeight: '500', color: colors.foreground }}>
                ログイン中
              </Text>
              <Text style={{ fontSize: 12, color: colors.mutedForeground }}>
                {user?.email}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={handleSignOut}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: 16,
              paddingVertical: 14,
              gap: 12,
            }}
          >
            <Ionicons name="log-out-outline" size={20} color={colors.foreground} />
            <Text style={{ fontSize: 15, color: colors.foreground }}>ログアウト</Text>
          </TouchableOpacity>
        </MotiView>

        {/* Theme section */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 100 }}
          style={{
            backgroundColor: colors.card,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: colors.border,
            overflow: 'hidden',
          }}
        >
          <Text style={{ fontSize: 13, fontWeight: '600', color: colors.mutedForeground, padding: 16, paddingBottom: 8 }}>
            テーマ
          </Text>
          {themeOptions.map((opt, index) => (
            <TouchableOpacity
              key={opt.value}
              onPress={() => setTheme(opt.value)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 16,
                paddingVertical: 14,
                gap: 12,
                borderTopWidth: index > 0 ? 1 : 0,
                borderTopColor: colors.border,
              }}
            >
              <Ionicons name={opt.icon as any} size={20} color={colors.foreground} />
              <Text style={{ flex: 1, fontSize: 15, color: colors.foreground }}>{opt.label}</Text>
              {theme === opt.value && (
                <Ionicons name="checkmark" size={18} color={colors.primary} />
              )}
            </TouchableOpacity>
          ))}
        </MotiView>

        {/* Danger zone */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 200 }}
          style={{
            backgroundColor: colors.card,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: colors.destructive + '44',
            overflow: 'hidden',
          }}
        >
          <Text style={{ fontSize: 13, fontWeight: '600', color: colors.destructive, padding: 16, paddingBottom: 8 }}>
            危険ゾーン
          </Text>
          <TouchableOpacity
            onPress={handleDeleteAccount}
            disabled={isDeleting}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: 16,
              paddingVertical: 14,
              gap: 12,
              opacity: isDeleting ? 0.5 : 1,
            }}
          >
            <Ionicons name="trash-outline" size={20} color={colors.destructive} />
            <Text style={{ fontSize: 15, color: colors.destructive }}>
              {isDeleting ? '削除中...' : 'アカウントを削除'}
            </Text>
          </TouchableOpacity>
        </MotiView>

        {/* App info */}
        <View style={{ alignItems: 'center', paddingVertical: 8 }}>
          <Text style={{ fontSize: 12, color: colors.mutedForeground }}>
            Mellow v1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
