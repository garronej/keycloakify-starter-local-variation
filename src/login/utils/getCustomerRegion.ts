const SESSION_STORAGE_KEY = "customerRegion";
const CUSTOMER_REGION_QUERY_PARAM = "customer_region";

export type CustomerRegion = "Mexico" | "US" | "Canada" | "Other";

function parseCustomerRegion(value: string): CustomerRegion {
    switch (value) {
        case "Mexico":
        case "US":
        case "Canada":
        case "Other":
            return value;
        default:
            return "Other";
    }
}

export function getCustomerRegion(): CustomerRegion {
    from_url: {
        const url = new URL(window.location.href);
        const value = url.searchParams.get(CUSTOMER_REGION_QUERY_PARAM);

        if (value === null) {
            break from_url;
        }

        // Remove the query parameter from the URL to keep it clean.
        url.searchParams.delete(CUSTOMER_REGION_QUERY_PARAM);
        window.history.replaceState({}, "", url.toString());

        const customerRegion = parseCustomerRegion(value);

        // Preserve the region while the user navigates between Keycloak pages.
        sessionStorage.setItem(SESSION_STORAGE_KEY, customerRegion);

        return customerRegion;
    }

    from_session_storage: {
        const value = sessionStorage.getItem(SESSION_STORAGE_KEY);

        if (value === null) {
            break from_session_storage;
        }

        return parseCustomerRegion(value);
    }

    return "Other";
}

export function captureCustomerRegionUrlParam(){
    getCustomerRegion();
}
