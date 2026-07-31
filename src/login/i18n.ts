import { i18nBuilder } from "keycloakify/login";

import type { ThemeName } from "../kc.gen";

/* eslint-disable @typescript-eslint/no-unused-vars */
const { useI18n, ofTypeI18n } = i18nBuilder
    .withThemeName<ThemeName>()
    .withCustomTranslations({
        en: {
            // Here the Keys that exist in the default 
            // language resources but that you want to overwrite.
            loginAccountTitle: "Sign In",
            emailForgotTitle: "Forgot Password",
            registerTitle: "Create Account",
            doRegister: "Create Account",
            // Here the custom message keys that you add.
            rrPerksHeader: "Earn 4% back -- or more!*",
            rrPerksTitle: "Shop. Get rewarded. Every time.",
            rrPerksDesc: "Plus shipping perks & so much more.",

            rewardEligibility_US: "You are eligible to rewards as a US customer.",
            rewardEligibility_Mexico: "You are eligible to rewards as a Mexican customer.",
            rewardEligibility_Canada: "You are eligible to rewards as a Canadian customer",
            rewardEligibility_Other: "Only customer from the US, Canada and Mexico are eligible for rewards.",
        },

        fr: {
            loginAccountTitle: "Se connecter",
            emailForgotTitle: "Mot de passe oublié",
            registerTitle: "Créer un compte",
            doRegister: "Créer un compte",
            rrPerksHeader: "Obtenez 4 % de remise en argent, ou plus!<span>*</span>",
            rrPerksTitle:
                "Faites vos achats. Recevez des récompenses. À&nbsp;chaque&nbsp;fois.",
            rrPerksDesc: "Plus des avantages sur la livraison et bien plus encore.",

            rewardEligibility_US:
                "En tant que client américain, vous pouvez bénéficier de récompenses.",
            rewardEligibility_Mexico:
                "En tant que client mexicain, vous pouvez bénéficier de récompenses.",
            rewardEligibility_Canada:
                "En tant que client canadien, vous pouvez bénéficier de récompenses.",
            rewardEligibility_Other:
                "Seuls les clients des États-Unis, du Canada et du Mexique peuvent bénéficier de récompenses.",
        },

        es: {
            loginAccountTitle: "Iniciar sesión",
            emailForgotTitle: "Restablecer contraseña",
            registerTitle: "Crear una cuenta",
            doRegister: "Crear una cuenta",
            rrPerksHeader: "Gana un 4 % de vuelta, ¡o más!<span>*</span>",
            rrPerksTitle: "Compra. Obtén recompensas. Siempre.",
            rrPerksDesc: "Además de ventajas de envío y mucho más.",

            rewardEligibility_US:
                "Como cliente estadounidense, puedes optar a recompensas.",
            rewardEligibility_Mexico:
                "Como cliente mexicano, puedes optar a recompensas.",
            rewardEligibility_Canada:
                "Como cliente canadiense, puedes optar a recompensas.",
            rewardEligibility_Other:
                "Solo los clientes de Estados Unidos, Canadá y México pueden optar a recompensas.",
        }

    })
    .build();

type I18n = typeof ofTypeI18n;

export { useI18n, type I18n };
