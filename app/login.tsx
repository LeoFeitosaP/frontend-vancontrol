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
 useWindowDimensions,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { authService } from '../services/api';
import {
 C,
 Brand,
 Label,
 Button,
 Panel,
 Pill,
} from '../components/atelier/ui';

export default function LoginScreen() {
 const { width } = useWindowDimensions();
 const wide = width > 850;

 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [show, setShow] = useState(false);
 const [loading, setLoading] = useState(false);
 const [error, setError] = useState('');

 async function submit() {
  if (!email.trim() || !password) {
   setError('Preencha e-mail e senha para continuar.');
   return;
  }

  setLoading(true);
  setError('');

  try {
   await authService.login(email.trim(), password);
   router.replace('/(main)');
  } catch (e: any) {
   setError(e?.message || 'Não foi possível entrar. Confira seus dados.');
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
           paddingHorizontal: wide ? 45 : 20,
           paddingVertical: wide ? 35 : 20,
           alignItems: 'center',
          }}
      >
       <StatusBar barStyle="light-content" />

       <View
           style={{
            width: '100%',
            maxWidth: 1260,
            flex: 1,
           }}
       >
        <View
            style={{
             flexDirection: 'row',
             alignItems: 'center',
             justifyContent: 'space-between',
             paddingBottom: 25,
             borderBottomWidth: 1,
             borderColor: C.line,
            }}
        >
         <Brand />

         <Pressable
             onPress={() => router.replace('/')}
             style={{
              flexDirection: 'row',
              gap: 9,
              alignItems: 'center',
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
           Voltar ao início
          </Text>
         </Pressable>
        </View>

        <View
            style={{
             flex: 1,
             flexDirection: wide ? 'row' : 'column',
             alignItems: 'center',
             justifyContent: 'center',
             gap: wide ? 80 : 35,
             paddingVertical: wide ? 80 : 42,
            }}
        >
         {wide && (
             <View style={{ flex: 1, gap: 24 }}>
              <Pill text="VANCONTROL / ACCESS" active />

              <Text
                  style={{
                   color: C.white,
                   fontSize: 62,
                   fontWeight: '900',
                   letterSpacing: -3,
                   lineHeight: 69,
                  }}
              >
               Sua jornada
               {'\n'}
               continua aqui.
              </Text>

              <Text
                  style={{
                   fontSize: 16,
                   color: C.muted,
                   lineHeight: 27,
                   maxWidth: 390,
                  }}
              >
               Entre para acessar suas rotas, acompanhar viagens e
               organizar seu transporte sem complicação.
              </Text>

              <View
                  style={{
                   height: 1,
                   backgroundColor: C.line,
                   marginTop: 35,
                  }}
              />

              <View
                  style={{
                   flexDirection: 'row',
                   gap: 14,
                   alignItems: 'center',
                  }}
              >
               <Ionicons
                   name="shield-checkmark-outline"
                   size={23}
                   color={C.white}
               />

               <Text
                   style={{
                    color: C.muted,
                    fontSize: 13,
                   }}
               >
                Acesso seguro para estudantes e equipes.
               </Text>
              </View>
             </View>
         )}

         <View
             style={{
              flex: 1,
              width: '100%',
              maxWidth: 475,
             }}
         >
          <Panel
              padding={wide ? 39 : 24}
              style={{ gap: 22 }}
          >
           <View style={{ gap: 11 }}>
            <Label>ACESSO À PLATAFORMA</Label>

            <Text
                style={{
                 color: C.white,
                 fontWeight: '800',
                 fontSize: 32,
                 letterSpacing: -1.2,
                }}
            >
             Bem-vindo de volta.
            </Text>

            <Text
                style={{
                 color: C.muted,
                 fontSize: 13,
                }}
            >
             Entre com suas credenciais para continuar.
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

           <View style={{ gap: 8 }}>
            <Text
                style={{
                 color: C.soft,
                 fontSize: 12,
                 fontWeight: '700',
                }}
            >
             Senha
            </Text>

            <View
                style={{
                 position: 'relative',
                 justifyContent: 'center',
                }}
            >
             <TextInput
                 placeholder="Sua senha"
                 placeholderTextColor={C.faint}
                 secureTextEntry={!show}
                 autoComplete="current-password"
                 style={[
                  inputStyle,
                  { paddingRight: 52 },
                 ]}
                 value={password}
                 onChangeText={setPassword}
             />

             <Pressable
                 onPress={() => setShow(v => !v)}
                 style={{
                  position: 'absolute',
                  right: 17,
                  padding: 5,
                 }}
             >
              <Ionicons
                  name={
                   show
                       ? 'eye-off-outline'
                       : 'eye-outline'
                  }
                  color={C.muted}
                  size={21}
              />
             </Pressable>
            </View>
           </View>

           <Pressable
               onPress={() => router.push('/forgot-password')}
               style={{
                alignSelf: 'flex-end',
                marginTop: -10,
               }}
           >
            <Text
                style={{
                 color: C.soft,
                 fontSize: 12,
                 fontWeight: '700',
                }}
            >
             Esqueceu sua senha?
            </Text>
           </Pressable>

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
                  Entrar na plataforma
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

           <View
               style={{
                flexDirection: 'row',
                justifyContent: 'center',
                gap: 6,
               }}
           >
            <Text
                style={{
                 color: C.muted,
                 fontSize: 13,
                }}
            >
             Ainda não tem uma conta?
            </Text>

            <Pressable
                onPress={() => router.push('/register')}
            >
             <Text
                 style={{
                  color: C.white,
                  fontWeight: '800',
                  fontSize: 13,
                 }}
             >
              Cadastre-se ↗
             </Text>
            </Pressable>
           </View>
          </Panel>
         </View>
        </View>

        <Text
            style={{
             color: C.faint,
             fontSize: 11,
            }}
        >
         © 2026 VanControl · Mobilidade universitária
        </Text>
       </View>
      </ScrollView>
     </KeyboardAvoidingView>
 );
}