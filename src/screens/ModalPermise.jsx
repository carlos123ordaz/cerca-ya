import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'

export default function ModalPermise({ setisModal, validateModal, onDecline }) {
    const handleAccept = () => {
        validateModal();
    }

    const handleDecline = () => {
        if (onDecline) {
            onDecline();
        }
    }

    return (
        <View style={{ justifyContent: 'center', alignItems: 'center', height: '100%', position: 'absolute', width: '100%', zIndex: 3, backgroundColor: 'rgba(0,0,0,0.6)' }}>
            <View style={{ backgroundColor: '#262626', padding: 20, width: '85%', borderRadius: 10 }}>
                <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold', marginBottom: 15 }}>
                    Permiso de ubicación
                </Text>
                <Text style={{ color: 'white', fontSize: 15, lineHeight: 22 }}>
                    Esta aplicación recopila datos de ubicación para habilitar el seguimiento de tu ruta en tiempo real y las alertas de proximidad a tu destino, incluso cuando la aplicación está cerrada o no está en uso.
                </Text>
                <Text style={{ color: 'white', marginTop: 10, fontSize: 15, lineHeight: 22 }}>
                    Estos datos también se utilizan para respaldar anuncios.
                </Text>
                <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 25, gap: 15 }}>
                    <TouchableOpacity
                        onPress={handleDecline}
                        style={{ paddingVertical: 12, paddingHorizontal: 20, minHeight: 48, justifyContent: 'center' }}>
                        <Text style={{ color: '#aaa', fontSize: 15, fontWeight: 'bold' }}>Rechazar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={handleAccept}
                        style={{ backgroundColor: '#1A73E8', paddingVertical: 12, paddingHorizontal: 25, borderRadius: 5, minHeight: 48, justifyContent: 'center' }}>
                        <Text style={{ color: 'white', fontSize: 15, fontWeight: 'bold' }}>Aceptar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}