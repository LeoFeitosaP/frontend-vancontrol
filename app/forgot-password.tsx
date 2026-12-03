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
import { router } from 'expo-router';

import { authService } from '../services/api';

import {
    C,
    Brand,
    Label,
    Panel,
} from '../components/atelier/ui';

export default function ForgotPasswordScreen() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    async function submit() {
        if (!email.trim()) {
            setError('Informe seu e-mail para continuar.');
            return;
        }

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            await authService.forgotPassword(email.trim());

            router.push({
                pathname: '/reset-password',
                params: { email: email.trim() },
            });
        } catch (e: any) {
            setError(
                e?.message || 'Não foi possível solicitar a recuperação.'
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
        outlineStyle: 'none',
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

                    <Panel padding={25} style={{ gap: 22 }}>
                        <View style={{ gap: 12 }}>
                            <Label>RECUPERAÇÃO DE ACESSO</Label>

                            <Text
                                style={{
                                    color: C.white,
                                    fontWeight: '800',
                                    fontSize: 30,
                                    letterSpacing: -1,
                                }}
                            >
                                Esqueceu sua senha?
                            </Text>

                            <Text
                                style={{
                                    color: C.muted,
                                    fontSize: 13,
                                    lineHeight: 21,
                                }}
                            >
                                Informe o e-mail associado à sua conta. Enviaremos um
                                código para você criar uma nova senha.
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
                                autoComplete="email"
                                value={email}
                                onChangeText={setEmail}
                            />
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
                                        Enviar código
                                    </Text>

                                    <Ionicons
                                        name="arrow-forward-outline"
                                        size={17}
                                        color={C.bg}
                                    />
                                </>
                            )}
                        </Pressable>

                        <View
                            style={{
                                height: 1,
                                backgroundColor: C.line,
                            }}
                        />

                        <Pressable
                            onPress={() => router.replace('/login')}
                            style={{
                                alignItems: 'center',
                            }}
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