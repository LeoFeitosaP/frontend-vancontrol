import React, { useState } from 'react';

import {
    View,
    Text,
    TextInput,
    Pressable,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    ActivityIndicator,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';

import { authService } from '../services/api';

import {
    C,
    Brand,
    Label,
    Panel,
} from '../components/atelier/ui';

export default function ResetPasswordScreen() {
    const params = useLocalSearchParams<{ email?: string }>();

    const [email, setEmail] = useState(params.email || '');
    const [pin, setPin] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    async function submit() {
        setError('');
        setSuccess('');

        if (!email.trim() || !pin.trim() || !newPassword || !confirmPassword) {
            setError('Preencha todos os campos para continuar.');
            return;
        }

        if (pin.length !== 6) {
            setError('O código deve conter 6 números.');
            return;
        }

        if (newPassword.length < 8) {
            setError('A nova senha deve ter pelo menos 8 caracteres.');
            return;
        }

        if (newPassword !== confirmPassword) {
            setError('As senhas informadas não são iguais.');
            return;
        }

        setLoading(true);

        try {
            await authService.resetPassword(
                email.trim(),
                pin.trim(),
                newPassword
            );

            setSuccess('Senha alterada com sucesso!');

            setTimeout(() => {
                router.replace('/login');
            }, 1500);
        } catch (e: any) {
            setError(
                e?.message || 'Não foi possível alterar sua senha.'
            );
        } finally {
            setLoading(false);
        }
    }

    const inputStyle = {
        height: 55,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#414141',
        backgroundColor: '#1C1C1C',
        color: C.white,
        paddingHorizontal: 16,
        fontSize: 14,
    } as any;

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: C.bg }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={{
                    flexGrow: 1,
                    paddingHorizontal: 20,
                    paddingVertical: 25,
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <StatusBar barStyle="light-content" />

                <View style={{ width: '100%', maxWidth: 475 }}>
                    <View
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            marginBottom: 30,
                        }}
                    >
                        <Brand />

                        <Pressable
                            onPress={() => router.back()}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                gap: 7,
                            }}
                        >
                            <Ionicons
                                name="arrow-back-outline"
                                size={17}
                                color={C.soft}
                            />

                            <Text
                                style={{
                                    color: C.soft,
                                    fontWeight: '700',
                                    fontSize: 12,
                                }}
                            >
                                Voltar
                            </Text>
                        </Pressable>
                    </View>

                    <Panel padding={25} style={{ gap: 20 }}>
                        <View style={{ gap: 12 }}>
                            <Label>SEGURANÇA DA CONTA</Label>

                            <Text
                                style={{
                                    color: C.white,
                                    fontWeight: '800',
                                    fontSize: 30,
                                    letterSpacing: -1,
                                }}
                            >
                                Criar nova senha
                            </Text>

                            <Text
                                style={{
                                    color: C.muted,
                                    fontSize: 13,
                                    lineHeight: 21,
                                }}
                            >
                                Informe o código recebido por e-mail e escolha
                                uma nova senha para sua conta.
                            </Text>
                        </View>

                        <View style={{ gap: 8 }}>
                            <Text
                                style={{
                                    color: C.soft,
                                    fontSize: 12,
                                    fontWeight: '700',
                                }}
                            >
                                E-mail
                            </Text>

                            <TextInput
                                placeholder="seu@email.com"
                                placeholderTextColor={C.faint}
                                style={inputStyle}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                value={email}
                                onChangeText={setEmail}
                            />
                        </View>

                        <View style={{ gap: 8 }}>
                            <Text
                                style={{
                                    color: C.soft,
                                    fontSize: 12,
                                    fontWeight: '700',
                                }}
                            >
                                Código de recuperação
                            </Text>

                            <TextInput
                                placeholder="Digite os 6 números"
                                placeholderTextColor={C.faint}
                                style={inputStyle}
                                keyboardType="number-pad"
                                maxLength={6}
                                value={pin}
                                onChangeText={(value) =>
                                    setPin(value.replace(/[^0-9]/g, ''))
                                }
                            />
                        </View>

                        <View style={{ gap: 8 }}>
                            <Text
                                style={{
                                    color: C.soft,
                                    fontSize: 12,
                                    fontWeight: '700',
                                }}
                            >
                                Nova senha
                            </Text>

                            <View style={{ position: 'relative' }}>
                                <TextInput
                                    placeholder="Digite sua nova senha"
                                    placeholderTextColor={C.faint}
                                    style={{
                                        ...inputStyle,
                                        paddingRight: 50,
                                    }}
                                    secureTextEntry={!showPassword}
                                    autoCapitalize="none"
                                    value={newPassword}
                                    onChangeText={setNewPassword}
                                />

                                <Pressable
                                    onPress={() => setShowPassword(!showPassword)}
                                    style={{
                                        position: 'absolute',
                                        right: 15,
                                        top: 18,
                                    }}
                                >
                                    <Ionicons
                                        name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                                        size={19}
                                        color={C.soft}
                                    />
                                </Pressable>
                            </View>
                        </View>

                        <View style={{ gap: 8 }}>
                            <Text
                                style={{
                                    color: C.soft,
                                    fontSize: 12,
                                    fontWeight: '700',
                                }}
                            >
                                Confirmar nova senha
                            </Text>

                            <View style={{ position: 'relative' }}>
                                <TextInput
                                    placeholder="Digite a senha novamente"
                                    placeholderTextColor={C.faint}
                                    style={{
                                        ...inputStyle,
                                        paddingRight: 50,
                                    }}
                                    secureTextEntry={!showConfirmPassword}
                                    autoCapitalize="none"
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                />

                                <Pressable
                                    onPress={() =>
                                        setShowConfirmPassword(!showConfirmPassword)
                                    }
                                    style={{
                                        position: 'absolute',
                                        right: 15,
                                        top: 18,
                                    }}
                                >
                                    <Ionicons
                                        name={
                                            showConfirmPassword
                                                ? 'eye-off-outline'
                                                : 'eye-outline'
                                        }
                                        size={19}
                                        color={C.soft}
                                    />
                                </Pressable>
                            </View>
                        </View>

                        {!!error && (
                            <View
                                style={{
                                    backgroundColor: '#252525',
                                    padding: 13,
                                    borderWidth: 1,
                                    borderColor: '#777',
                                    borderRadius: 10,
                                    flexDirection: 'row',
                                    gap: 9,
                                }}
                            >
                                <Ionicons
                                    name="alert-circle-outline"
                                    color={C.white}
                                    size={18}
                                />

                                <Text
                                    style={{
                                        color: C.soft,
                                        fontSize: 12,
                                        flex: 1,
                                        lineHeight: 19,
                                    }}
                                >
                                    {error}
                                </Text>
                            </View>
                        )}

                        {!!success && (
                            <View
                                style={{
                                    backgroundColor: '#1D2921',
                                    padding: 13,
                                    borderWidth: 1,
                                    borderColor: '#42634B',
                                    borderRadius: 10,
                                    flexDirection: 'row',
                                    gap: 9,
                                }}
                            >
                                <Ionicons
                                    name="checkmark-circle-outline"
                                    color="#A5D6AE"
                                    size={18}
                                />

                                <Text
                                    style={{
                                        color: '#A5D6AE',
                                        fontSize: 12,
                                        flex: 1,
                                        lineHeight: 19,
                                    }}
                                >
                                    {success}
                                </Text>
                            </View>
                        )}

                        <Pressable
                            disabled={loading}
                            onPress={submit}
                            style={({ pressed }) => ({
                                height: 54,
                                borderRadius: 12,
                                backgroundColor: C.white,
                                alignItems: 'center',
                                justifyContent: 'center',
                                opacity: pressed ? 0.75 : loading ? 0.6 : 1,
                                flexDirection: 'row',
                                gap: 10,
                            })}
                        >
                            {loading ? (
                                <ActivityIndicator color={C.bg} />
                            ) : (
                                <>
                                    <Text
                                        style={{
                                            fontSize: 14,
                                            fontWeight: '800',
                                            color: C.bg,
                                        }}
                                    >
                                        Alterar senha
                                    </Text>

                                    <Ionicons
                                        name="arrow-forward-outline"
                                        size={17}
                                        color={C.bg}
                                    />
                                </>
                            )}
                        </Pressable>

                        <Pressable
                            onPress={() => router.replace('/login')}
                            style={{ alignItems: 'center' }}
                        >
                            <Text
                                style={{
                                    color: C.soft,
                                    fontSize: 13,
                                    fontWeight: '700',
                                }}
                            >
                                Voltar para o login
                            </Text>
                        </Pressable>
                    </Panel>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}