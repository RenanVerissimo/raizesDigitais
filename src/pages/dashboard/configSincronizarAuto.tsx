import React, { useState } from "react";
import { StatusBar, StyleSheet, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Card, MD3LightTheme, PaperProvider, Switch, Text } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ConfigSincronizarAuto() {
    const navigation = useNavigation();
    const [automatico, setAutomatico] = useState(false);

    return (
        <PaperProvider theme={MD3LightTheme}>
            <SafeAreaView style={styles.container}>
                <StatusBar barStyle="dark-content" />
                <View style={styles.content}>
                    <View style={styles.header}>
                        <TouchableOpacity
                            onPress={() => navigation.goBack()}
                            accessibilityRole="button"
                            accessibilityLabel="Voltar"
                            style={styles.backButton}
                        >
                            <Feather name="arrow-left" size={24} color="#1e293b" />
                        </TouchableOpacity>
                        <Text style={styles.title}>Sincronização</Text>
                    </View>
                    <Text style={styles.description}>
                        Escolha como deseja sincronizar os registros realizados no modo offline.
                    </Text>

                    <Card mode="outlined" style={styles.card}>
                        <Card.Content style={styles.cardContent}>
                            <View style={styles.labelContainer}>
                                <Text style={styles.label}>Sincronização automática</Text>
                                <Text style={[styles.status, automatico && styles.statusActive]}>
                                    {automatico ? "Ativada" : "Desativada"}
                                </Text>
                            </View>

                            <View style={styles.switchContainer}>
                                <Switch
                                    value={automatico}
                                    onValueChange={setAutomatico}
                                    color="#357abd"
                                    accessibilityLabel="Sincronização automática"
                                    accessibilityRole="switch"
                                    accessibilityState={{ checked: automatico }}
                                />
                            </View>
                        </Card.Content>
                    </Card>
                </View>
            </SafeAreaView>
        </PaperProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f7fa",
    },
    content: {
        width: "100%",
        maxWidth: 560,
        alignSelf: "center",
        paddingHorizontal: 24,
        paddingTop: 32,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        minHeight: 44,
        paddingHorizontal: 48,
        marginBottom: 10,
    },
    backButton: {
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        minWidth: 44,
        minHeight: 44,
        alignItems: "center",
        justifyContent: "center",
    },
    title: {
        flex: 1,
        textAlign: "center",
        fontSize: 24,
        fontWeight: "700",
        color: "#1e293b",
    },
    description: {
        textAlign: "center",
        fontSize: 15,
        lineHeight: 23,
        color: "#64748b",
        marginBottom: 24,
    },
    card: {
        backgroundColor: "#ffffff",
        borderRadius: 20,
        borderColor: "#e2e8f0",
    },
    cardContent: {
        alignItems: "center",
        gap: 16,
        paddingHorizontal: 20,
        paddingVertical: 20,
    },
    labelContainer: {
        width: "100%",
    },
    label: {
        textAlign: "center",
        fontSize: 16,
        fontWeight: "600",
        lineHeight: 23,
        color: "#1e293b",
    },
    status: {
        textAlign: "center",
        marginTop: 4,
        fontSize: 13,
        fontWeight: "500",
        color: "#64748b",
    },
    statusActive: {
        color: "#357abd",
    },
    switchContainer: {
        minWidth: 56,
        minHeight: 48,
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
    },
});
