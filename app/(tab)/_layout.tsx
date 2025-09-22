import { Stack, Tabs } from "expo-router";
import React from "react";
function Layout() {
    return (
        <Tabs>
            <Tabs.Screen name="index"></Tabs.Screen>
            <Tabs.Screen name="about"></Tabs.Screen>
        </Tabs>
    )
}