import { resources, useRoutes as useRoutes } from "@/App";
import { dataProvider } from "@/providers/data";

const appSwitcher = {
    id: "remote-gateway" as const,
    i18nKey: "remote-gateway",
    color: "bg-purple-500",
    link: "/remote-gateway/blog-posts",
    productionReady: false,
    icon: () => <>
        {/* rocket emoji */}
        test
    </>,
};

export const bootstrap = async () => {
    return {
        dataProviderName: "remote-gw" as const,
        resources: resources,
        routes: useRoutes,
        dataProvider: dataProvider,
        accessControl: null,
        i18nNamespaces: [],
        appSwitcher,
    };
};