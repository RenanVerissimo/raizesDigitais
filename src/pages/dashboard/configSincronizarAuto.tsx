import React, { useState } from "react";
import { StatusBar, StyleSheet, View } from "react-native";
import { Card, MD3LightTheme, PaperProvider, Switch, Text } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ConfigSincronizarAuto() {
    const [automatico, setAutomatico] = useState(false);

    return (
        <PaperProvider theme={MD3LightTheme}>
            <SafeAreaView style={styles.container}>
                <StatusBar barStyle="dark-content" />
                <View style={styles.content}>
                    <Text style={styles.title}>Sincronização</Text>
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
    title: {
        fontSize: 24,
        fontWeight: "700",
        color: "#1e293b",
        marginBottom: 10,
    },
    description: {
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
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
        paddingHorizontal: 20,
        paddingVertical: 20,
    },
    labelContainer: {
        flex: 1,
    },
    label: {
        fontSize: 16,
        fontWeight: "600",
        lineHeight: 23,
        color: "#1e293b",
    },
    status: {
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
