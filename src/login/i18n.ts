import { i18nBuilder } from "keycloakify/login";

import type { ThemeName } from "../kc.gen";

/* eslint-disable @typescript-eslint/no-unused-vars */
const { useI18n, ofTypeI18n } = i18nBuilder
    .withThemeName<ThemeName>()
    .withExtraLanguages({
        "en-US": {
            label: "English (US)",
            getMessages: () => import("./i18n.en-US")
        },
        "en-CA": {
            label: "English (Canadian)",
            getMessages: () => import("./i18n.en-CA")
        },
        "en-INTL": {
            label: "English (International)",
            getMessages: () => import("./i18n.en-INTL")
        },
        "en-MX": {
            label: "English (Mexican)",
            getMessages: () => import("./i18n.en-MX")
        },
        "fr-CA": {
            // cspell: disable
            label: "Français (Canadien)",
            // cspell: enable
            getMessages: () => import("./i18n.fr-CA")
        },
        "es-INTL": {
            // cspell: disable
            label: "Español (internacional)",
            // cspell: enable
            getMessages: () => import("./i18n.es-INTL")
        },
        "es-MX": {
            // cspell: disable
            label: "Español (México)",
            // cspell: enable
            getMessages: () => import("./i18n.es-MX")
        },
    })
    .withCustomTranslations({
        en: {
            loginAccountTitle: "Sign In",
            emailForgotTitle: "Forgot Password",
            registerTitle: "Create Account",
            doRegister: "Create Account",
            rrPerksHeader: "Earn 4% back -- or more!*",
            rrPerksTitle: "Shop. Get rewarded. Every time.",
            rrPerksDesc: "Plus shipping perks & so much more.",
            missingFirstNameMessage: "Please enter your first name.",
            invalidUserMessage: "Your email and password are incorrect.",
            invalidEmailMessage: "Please enter a valid email address.",
            missingLastNameMessage: "Please enter your last name.",
            missingEmailMessage: "Please enter your email address.",
            missingPasswordMessage: "Please enter your password.",
            missingConfirmPasswordMessage: "Please enter your password once again.",
            noConfirmPasswordMatchMessage:
                "Please confirm the two passwords you have entered match.",
            missingBirthMonthMessage: "Please enter your birth month.",
            missingBirthDayMessage: "Please enter your birthday.",
            passwordWithOutValidation:
                "Please enter a password that contains 8-25 characters with at least one letter and one number.",
            missingPostalCode: "Please enter your zip/postal code.",
            invalidPostalCode:
                "Please enter a valid US, Canadian or Puerto Rico zip/postal code.",
            missingPhoneNumber: "Please enter your Phone Number.",
            invalidPhoneNumber: "Please enter a valid Phone Number.",
            invalidDateMessage: "Please enter valid day.",
            missingFormInput: "Please enter a value.",
            loginPasswordRequirements: "8-25 Characters",
            forgotPassword: "Forgot Password?",
            forgotPasswordTitle: "Forgot password",
            forgotPasswordMessage: "We'll email you a reset link.",
            missingUsernameMessage: "Please enter your email address.",
            doSend: "Send Reset Link",
            doEdit: "Edit",
            doSave: "Save",
            doSetPassword: "Set Password",
            doSendLink: "Send Link",
            sendNewLink: "Send New Link",
            doResendCode: "Resend Code",
            doResendCodeTimer: "Resend code in {0}s",
            otpInputFormEmail: "Enter the code sent to your email",
            otpInputFormSMS: "Enter the code sent to (•••) •••-{0}",
            otpInputFormSMSFallback: "Enter the code sent to your phone",
            rememberMeTooltip:
                "Stay signed in on this device for faster access. For your security, only select this on a personal or trusted device.",
            keepMeSignedIn: "Keep me signed in",
            createAccountMessage:
                "Earn 4% back (or more!) in rewards on every purchase, plus shipping perks & more.",
            createAccountAction: "Sign Up — It's Free!",
            createANewPasswordMessage:
                "Enter the email you provided in-store. We'll send a one-time code to confirm your identity and create a password.",
            createAPasswordMessage: "Signed up for Real Rewards in-store?",
            createAPassword: "Create a Password",
            createAPasswordTitle: "Create a password",
            enableFaceId: "Enable FaceId",
            updatePasswordDescription:
                "8-25 characters including one letter and one number, and different from your last 5 passwords",
            username: "Username",
            password: "Password",
            passwordRequirements: "8-25 characters including one letter and one number",
            passwordNew: "New Password",
            passwordConfirm: "Confirm Password",
            passwordPlaceholder: "Password",
            email: "Email",
            firstName: "First Name",
            lastName: "Last Name",
            postalCode: "Zip Code",
            phoneNumber: "Phone Number",
            phoneNumberMessage:
                "Get easier account & rewards access. Don't worry, we won't text you!",
            termsText:
                'I accept the Real Rewards <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/terms-conditions">Terms & Conditions</a>, and consent to the data collection practices outlined in the <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/privacy-notice">Privacy Notice</a>, including the <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/real-rewards-information">California Notice of Financial Incentive</a>.',
            termsFirstParagraph:
                "We'll send email and/or texts to your contact info above. Offer valid for new email and text subscribers only. By selecting AE and/or Aerie texts, you are providing consent to receive recurring mobile marketing text messages from AE and/or Aerie at the mobile number you have provided above. You agree that messages may be sent using an auto dialer. Consent is not required to purchase. Message and data rates may apply. <a href='{0}/{1}/{2}/content/help/shipping-handling' class='terms-supported-carriers' target='_blank' rel='noopener noreferrer'>Supported Carriers</a>",
            termsSecondParagraph:
                'Text "HELP" for help or "STOP" to unsubscribe at any time to 32453. Any information you provide will be held in accordance with our <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/privacy-notice">Privacy Notice</a> and <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/terms-of-use">Terms of Use</a>.',
            termsSupportedCarriers: "Supported Carriers",
            termsFinalMessage:
                'Real Rewards is for U.S. and Canadian customers only. By creating an account, you affirm that you have read, understood, and consent to the <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/terms-of-use">Terms of Use</a>.',
            appNotifications: "App Notifications",
            optional: "Optional",
            pushNotifications: "Push Notifications",
            resetPasswordTitle: "Reset your password",
            updatePasswordTitle: "Update your password",
            youRequestedAChange: "you requested a change…",
            resetPasswordLinkDisclaimer:
                "This link will expire after 30 minutes or after you change your password. Your existing password will still work until you reset it. If you didn't request that your password be reset (or remember your old password), then simply ignore this email.",
            needHelpLetsChat: "Need help? Let's chat.",
            liveChat: "Live Chat",
            emailUs: "Email Us",
            privacyNotices: "Privacy Notices",
            signUpForEmail: "Sign Up For Email",
            addToAddressBook: "Add [ae@notifications.ae.com] to your address book.",
            preferencesMessage:
                "Get an exclusive offer when you sign up, plus inside access to even more offers, new arrivals, style tips and more.",
            birthdayMessage: "Share your birthday and get a bonus reward every year!",
            birthMonth: "Month",
            aerieTexts: "Aerie Texts",
            aeTexts: "AE Texts",
            textSignup: "Sign up for texts — get (a bonus!) 15% off",
            preferences: "Sign up for emails — get 10% off",
            emailSignup: "Email Signup",
            aerieEmails: "Aerie Emails",
            aeEmails: "AE Emails",
            birthDay: "Day",
            january: "January",
            february: "February",
            march: "March",
            april: "April",
            may: "May",
            june: "June",
            july: "July",
            august: "August",
            september: "September",
            october: "October",
            november: "November",
            december: "December",
            ageConsentMessage: "I am at least 16 years old.",
            termsFirstParagraphIntl: "Some other message",
            birthday: "Birthday",
            learnMore: "Learn More",
            emailSentMessage:
                "<span class='message-header'>Email sent!</span> <span class='message-one'>Check your email for a link to reset your password.</span> <span class='message-two'>Still need help? Contact <a id='customer-service' class='csc-link' target='_parent' href='{0}/{1}/{2}/content/help/contact-us'>Customer Service</a></span>",
            forgotPasswordSuccessMessage:
                "Check your email for a link to reset your password.",
            createPasswordSuccessMessage:
                "Check your email for a link to set your password.",
            expiredActionMessage: "Action expired. Please continue with login now.",
            accountHasBeenUpdated: "Your account has been updated.",
            continueShopping: "Continue shopping",
            pageExpiredTitle: "Link Expired",
            expiredActionTokenNoSessionMessage:
                "The reset link you are trying to use has either expired or has been used in the past.",
            expiredActionTokenNoSessionMessageCopy:
                "If you still need to set your password, enter your email address below and we'll send you a new link.",
            expiredActionTokenNoSessionMessageNeedHelp:
                "Need help? Contact Customer Service at 1 (888) 232-4535 or <a id='customer-service' class='csc-link' target='_blank' href='{0}/{1}/{2}/content/help/contact-us'>Live Chat</a>.",
            invalidPasswordMessage:
                "Please enter a password that contains 8-25 characters with at least one letter and one number.",
            doClickHere: "Click here",
            expiredActionTokenNoSessionMessageTail:
                "if you still need to reset your password to return to Sign In and request a new link.",
            smsOTPLogin: "Text a code to",
            emailOTPLogin: "Email a code to {0}",
            passwordLogin: "Password",
            loginSelect: "Choose a sign in method",
            loginSelectKeyframe: "Choose a verification method",
            doLogIn: "Continue",
            otpSelectDescription:
                "Verify with a one-time code to update your email or phone number.<br><br>Choose how to get your code:",
            otpSelectDescriptionMfaEnable:
                "Keep your account safe with a one-time code whenever you sign in from a new location.<br><br>Choose how to get your code:",
            otpSelectDescriptionMfaDisable:
                "To turn off two-step verification, choose how to get your one-time code below.",
            mobileNumberNotProvided: "Phone number not provided",
            doDisableMFA: "Disable Two-Factor Authentication",
            doEnableMFA: "Enable Two-Factor Authentication",
            doVerify: "Verify",
            doSendCode: "Send Code",
            invalidOTPDefault: "Invalid access code.",
            invalidCode: "Verification code does not match. Please try again.",
            enterYourPassword: "Enter your password",
            userDoesNotExist:
                "This email isn't linked to an active account. Try again or <a href='{0}' class='csc-link-error'>create a new account</a>.",
            emailExistsMessage:
                "This email address is already in use.<a href='{0}' class='csc-link-error js-sign-in-modal' style='margin: 0 10px;'>Sign In</a> <a href='{1}' class='csc-link-error js-reset-password-link'>Reset Password</a>",
            emailAlreadyInUseMatch: "already in use",
            passwordNotConfigured:
                "<a href='{0}' class='csc-link-error'>Create a password</a> now to finish setting up your Real Rewards account.",
            authCodeInvalid: "Verification code does not match. Please try again.",
            authCodeExpired: "Your code has timed out. Resend code to get a new one.",
            basePrefixLink: "${properties.legalBasePrefixLink}",
            authCodeMaxAttemptsExceeded:
                "You've exceeded the maximum number of codes you can request in 30 minutes.<br/>Still need help? Contact <a id='customer-service' rel='noopener noreferrer' class='csc-link max-attempts-exceeded' target='_blank' href='{0}/{1}/{2}/content/help/contact-us'>Customer Service</a>.",
            accountLockedBruteForce:
                "Hold up, there's a problem. Looks like you're having trouble with your login. We locked your account for {0} minutes just to be safe.",
            accountLockoutWarning:
                "The entered username or password is incorrect and you have 1 more attempt before you get locked out of your account.",
            invalidPasswordHistoryMessage:
                "Your new password cannot match your previous three passwords.",
            newCodeSentMessage:
                "<span class='message-header'>New code sent!</span> <span class='message-one'>A new verification code has been sent to your chosen delivery method.</span>",
            passwordAlreadyExists: "Password already exists for this account."
        },
        "en-CA": {
            termsText:
                'I accept the Real Rewards <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/terms-conditions">Terms & Conditions</a>',


            loginAccountTitle: "Sign In",
            emailForgotTitle: "Forgot Password",
            registerTitle: "Create Account",
            doRegister: "Create Account",
            rrPerksHeader: "Earn 4% back -- or more!*",
            rrPerksTitle: "Shop. Get rewarded. Every time.",
            rrPerksDesc: "Plus shipping perks & so much more.",
            missingFirstNameMessage: "Please enter your first name.",
            invalidUserMessage: "Your email and password are incorrect.",
            invalidEmailMessage: "Please enter a valid email address.",
            missingLastNameMessage: "Please enter your last name.",
            missingEmailMessage: "Please enter your email address.",
            missingPasswordMessage: "Please enter your password.",
            missingConfirmPasswordMessage: "Please enter your password once again.",
            noConfirmPasswordMatchMessage:
                "Please confirm the two passwords you have entered match.",
            missingBirthMonthMessage: "Please enter your birth month.",
            missingBirthDayMessage: "Please enter your birthday.",
            passwordWithOutValidation:
                "Please enter a password that contains 8-25 characters with at least one letter and one number.",
            missingPostalCode: "Please enter your zip/postal code.",
            invalidPostalCode:
                "Please enter a valid US, Canadian or Puerto Rico zip/postal code.",
            missingPhoneNumber: "Please enter your Phone Number.",
            invalidPhoneNumber: "Please enter a valid Phone Number.",
            invalidDateMessage: "Please enter valid day.",
            missingFormInput: "Please enter a value.",
            loginPasswordRequirements: "8-25 Characters",
            forgotPassword: "Forgot Password?",
            forgotPasswordTitle: "Forgot password",
            forgotPasswordMessage: "We'll email you a reset link.",
            missingUsernameMessage: "Please enter your email address.",
            doSend: "Send Reset Link",
            doEdit: "Edit",
            doSave: "Save",
            doSetPassword: "Set Password",
            doSendLink: "Send Link",
            sendNewLink: "Send New Link",
            doResendCode: "Resend Code",
            doResendCodeTimer: "Resend code in {0}s",
            otpInputFormEmail: "Enter the code sent to your email",
            otpInputFormSMS: "Enter the code sent to (•••) •••-{0}",
            otpInputFormSMSFallback: "Enter the code sent to your phone",
            rememberMeTooltip:
                "Stay signed in on this device for faster access. For your security, only select this on a personal or trusted device.",
            keepMeSignedIn: "Keep me signed in",
            createAccountMessage:
                "Earn 4% back (or more!) in rewards on every purchase, plus shipping perks & more.",
            createAccountAction: "Sign Up — It's Free!",
            createANewPasswordMessage:
                "Enter the email you provided in-store. We'll send a one-time code to confirm your identity and create a password.",
            createAPasswordMessage: "Signed up for Real Rewards in-store?",
            createAPassword: "Create a Password",
            createAPasswordTitle: "Create a password",
            enableFaceId: "Enable FaceId",
            updatePasswordDescription:
                "8-25 characters including one letter and one number, and different from your last 5 passwords",
            username: "Username",
            password: "Password",
            passwordRequirements: "8-25 characters including one letter and one number",
            passwordNew: "New Password",
            passwordConfirm: "Confirm Password",
            passwordPlaceholder: "Password",
            email: "Email",
            firstName: "First Name",
            lastName: "Last Name",
            postalCode: "Zip Code",
            phoneNumber: "Phone Number",
            phoneNumberMessage:
                "Get easier account & rewards access. Don't worry, we won't text you!",
            termsFirstParagraph:
                "We'll send email and/or texts to your contact info above. Offer valid for new email and text subscribers only. By selecting AE and/or Aerie texts, you are providing consent to receive recurring mobile marketing text messages from AE and/or Aerie at the mobile number you have provided above. You agree that messages may be sent using an auto dialer. Consent is not required to purchase. Message and data rates may apply. <a href='{0}/{1}/{2}/content/help/shipping-handling' class='terms-supported-carriers' target='_blank' rel='noopener noreferrer'>Supported Carriers</a>",
            termsSecondParagraph:
                'Text "HELP" for help or "STOP" to unsubscribe at any time to 32453. Any information you provide will be held in accordance with our <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/privacy-notice">Privacy Notice</a> and <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/terms-of-use">Terms of Use</a>.',
            termsSupportedCarriers: "Supported Carriers",
            termsFinalMessage:
                'Real Rewards is for U.S. and Canadian customers only. By creating an account, you affirm that you have read, understood, and consent to the <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/terms-of-use">Terms of Use</a>.',
            appNotifications: "App Notifications",
            optional: "Optional",
            pushNotifications: "Push Notifications",
            resetPasswordTitle: "Reset your password",
            updatePasswordTitle: "Update your password",
            youRequestedAChange: "you requested a change…",
            resetPasswordLinkDisclaimer:
                "This link will expire after 30 minutes or after you change your password. Your existing password will still work until you reset it. If you didn't request that your password be reset (or remember your old password), then simply ignore this email.",
            needHelpLetsChat: "Need help? Let's chat.",
            liveChat: "Live Chat",
            emailUs: "Email Us",
            privacyNotices: "Privacy Notices",
            signUpForEmail: "Sign Up For Email",
            addToAddressBook: "Add [ae@notifications.ae.com] to your address book.",
            preferencesMessage:
                "Get an exclusive offer when you sign up, plus inside access to even more offers, new arrivals, style tips and more.",
            birthdayMessage: "Share your birthday and get a bonus reward every year!",
            birthMonth: "Month",
            aerieTexts: "Aerie Texts",
            aeTexts: "AE Texts",
            textSignup: "Sign up for texts — get (a bonus!) 15% off",
            preferences: "Sign up for emails — get 10% off",
            emailSignup: "Email Signup",
            aerieEmails: "Aerie Emails",
            aeEmails: "AE Emails",
            birthDay: "Day",
            january: "January",
            february: "February",
            march: "March",
            april: "April",
            may: "May",
            june: "June",
            july: "July",
            august: "August",
            september: "September",
            october: "October",
            november: "November",
            december: "December",
            ageConsentMessage: "I am at least 16 years old.",
            termsFirstParagraphIntl: "Some other message",
            birthday: "Birthday",
            learnMore: "Learn More",
            emailSentMessage:
                "<span class='message-header'>Email sent!</span> <span class='message-one'>Check your email for a link to reset your password.</span> <span class='message-two'>Still need help? Contact <a id='customer-service' class='csc-link' target='_parent' href='{0}/{1}/{2}/content/help/contact-us'>Customer Service</a></span>",
            forgotPasswordSuccessMessage:
                "Check your email for a link to reset your password.",
            createPasswordSuccessMessage:
                "Check your email for a link to set your password.",
            expiredActionMessage: "Action expired. Please continue with login now.",
            accountHasBeenUpdated: "Your account has been updated.",
            continueShopping: "Continue shopping",
            pageExpiredTitle: "Link Expired",
            expiredActionTokenNoSessionMessage:
                "The reset link you are trying to use has either expired or has been used in the past.",
            expiredActionTokenNoSessionMessageCopy:
                "If you still need to set your password, enter your email address below and we'll send you a new link.",
            expiredActionTokenNoSessionMessageNeedHelp:
                "Need help? Contact Customer Service at 1 (888) 232-4535 or <a id='customer-service' class='csc-link' target='_blank' href='{0}/{1}/{2}/content/help/contact-us'>Live Chat</a>.",
            invalidPasswordMessage:
                "Please enter a password that contains 8-25 characters with at least one letter and one number.",
            doClickHere: "Click here",
            expiredActionTokenNoSessionMessageTail:
                "if you still need to reset your password to return to Sign In and request a new link.",
            smsOTPLogin: "Text a code to",
            emailOTPLogin: "Email a code to {0}",
            passwordLogin: "Password",
            loginSelect: "Choose a sign in method",
            loginSelectKeyframe: "Choose a verification method",
            doLogIn: "Continue",
            otpSelectDescription:
                "Verify with a one-time code to update your email or phone number.<br><br>Choose how to get your code:",
            otpSelectDescriptionMfaEnable:
                "Keep your account safe with a one-time code whenever you sign in from a new location.<br><br>Choose how to get your code:",
            otpSelectDescriptionMfaDisable:
                "To turn off two-step verification, choose how to get your one-time code below.",
            mobileNumberNotProvided: "Phone number not provided",
            doDisableMFA: "Disable Two-Factor Authentication",
            doEnableMFA: "Enable Two-Factor Authentication",
            doVerify: "Verify",
            doSendCode: "Send Code",
            invalidOTPDefault: "Invalid access code.",
            invalidCode: "Verification code does not match. Please try again.",
            enterYourPassword: "Enter your password",
            userDoesNotExist:
                "This email isn't linked to an active account. Try again or <a href='{0}' class='csc-link-error'>create a new account</a>.",
            emailExistsMessage:
                "This email address is already in use.<a href='{0}' class='csc-link-error js-sign-in-modal' style='margin: 0 10px;'>Sign In</a> <a href='{1}' class='csc-link-error js-reset-password-link'>Reset Password</a>",
            emailAlreadyInUseMatch: "already in use",
            passwordNotConfigured:
                "<a href='{0}' class='csc-link-error'>Create a password</a> now to finish setting up your Real Rewards account.",
            authCodeInvalid: "Verification code does not match. Please try again.",
            authCodeExpired: "Your code has timed out. Resend code to get a new one.",
            basePrefixLink: "${properties.legalBasePrefixLink}",
            authCodeMaxAttemptsExceeded:
                "You've exceeded the maximum number of codes you can request in 30 minutes.<br/>Still need help? Contact <a id='customer-service' rel='noopener noreferrer' class='csc-link max-attempts-exceeded' target='_blank' href='{0}/{1}/{2}/content/help/contact-us'>Customer Service</a>.",
            accountLockedBruteForce:
                "Hold up, there's a problem. Looks like you're having trouble with your login. We locked your account for {0} minutes just to be safe.",
            accountLockoutWarning:
                "The entered username or password is incorrect and you have 1 more attempt before you get locked out of your account.",
            invalidPasswordHistoryMessage:
                "Your new password cannot match your previous three passwords.",
            newCodeSentMessage:
                "<span class='message-header'>New code sent!</span> <span class='message-one'>A new verification code has been sent to your chosen delivery method.</span>",
            passwordAlreadyExists: "Password already exists for this account."


        },
        "en-INTL": {
            termsFinalMessage:
                'By creating an account, you affirm that you have read, understood, and consent to the <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/privacy-notice">Privacy Notices</a> and <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/terms-of-use">Terms of Use</a>.',


            loginAccountTitle: "Sign In",
            emailForgotTitle: "Forgot Password",
            registerTitle: "Create Account",
            doRegister: "Create Account",
            rrPerksHeader: "Earn 4% back -- or more!*",
            rrPerksTitle: "Shop. Get rewarded. Every time.",
            rrPerksDesc: "Plus shipping perks & so much more.",
            missingFirstNameMessage: "Please enter your first name.",
            invalidUserMessage: "Your email and password are incorrect.",
            invalidEmailMessage: "Please enter a valid email address.",
            missingLastNameMessage: "Please enter your last name.",
            missingEmailMessage: "Please enter your email address.",
            missingPasswordMessage: "Please enter your password.",
            missingConfirmPasswordMessage: "Please enter your password once again.",
            noConfirmPasswordMatchMessage:
                "Please confirm the two passwords you have entered match.",
            missingBirthMonthMessage: "Please enter your birth month.",
            missingBirthDayMessage: "Please enter your birthday.",
            passwordWithOutValidation:
                "Please enter a password that contains 8-25 characters with at least one letter and one number.",
            missingPostalCode: "Please enter your zip/postal code.",
            invalidPostalCode:
                "Please enter a valid US, Canadian or Puerto Rico zip/postal code.",
            missingPhoneNumber: "Please enter your Phone Number.",
            invalidPhoneNumber: "Please enter a valid Phone Number.",
            invalidDateMessage: "Please enter valid day.",
            missingFormInput: "Please enter a value.",
            loginPasswordRequirements: "8-25 Characters",
            forgotPassword: "Forgot Password?",
            forgotPasswordTitle: "Forgot password",
            forgotPasswordMessage: "We'll email you a reset link.",
            missingUsernameMessage: "Please enter your email address.",
            doSend: "Send Reset Link",
            doEdit: "Edit",
            doSave: "Save",
            doSetPassword: "Set Password",
            doSendLink: "Send Link",
            sendNewLink: "Send New Link",
            doResendCode: "Resend Code",
            doResendCodeTimer: "Resend code in {0}s",
            otpInputFormEmail: "Enter the code sent to your email",
            otpInputFormSMS: "Enter the code sent to (•••) •••-{0}",
            otpInputFormSMSFallback: "Enter the code sent to your phone",
            rememberMeTooltip:
                "Stay signed in on this device for faster access. For your security, only select this on a personal or trusted device.",
            keepMeSignedIn: "Keep me signed in",
            createAccountMessage:
                "Earn 4% back (or more!) in rewards on every purchase, plus shipping perks & more.",
            createAccountAction: "Sign Up — It's Free!",
            createANewPasswordMessage:
                "Enter the email you provided in-store. We'll send a one-time code to confirm your identity and create a password.",
            createAPasswordMessage: "Signed up for Real Rewards in-store?",
            createAPassword: "Create a Password",
            createAPasswordTitle: "Create a password",
            enableFaceId: "Enable FaceId",
            updatePasswordDescription:
                "8-25 characters including one letter and one number, and different from your last 5 passwords",
            username: "Username",
            password: "Password",
            passwordRequirements: "8-25 characters including one letter and one number",
            passwordNew: "New Password",
            passwordConfirm: "Confirm Password",
            passwordPlaceholder: "Password",
            email: "Email",
            firstName: "First Name",
            lastName: "Last Name",
            postalCode: "Zip Code",
            phoneNumber: "Phone Number",
            phoneNumberMessage:
                "Get easier account & rewards access. Don't worry, we won't text you!",
            termsText:
                'I accept the Real Rewards <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/terms-conditions">Terms & Conditions</a>, and consent to the data collection practices outlined in the <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/privacy-notice">Privacy Notice</a>, including the <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/real-rewards-information">California Notice of Financial Incentive</a>.',
            termsFirstParagraph:
                "We'll send email and/or texts to your contact info above. Offer valid for new email and text subscribers only. By selecting AE and/or Aerie texts, you are providing consent to receive recurring mobile marketing text messages from AE and/or Aerie at the mobile number you have provided above. You agree that messages may be sent using an auto dialer. Consent is not required to purchase. Message and data rates may apply. <a href='{0}/{1}/{2}/content/help/shipping-handling' class='terms-supported-carriers' target='_blank' rel='noopener noreferrer'>Supported Carriers</a>",
            termsSecondParagraph:
                'Text "HELP" for help or "STOP" to unsubscribe at any time to 32453. Any information you provide will be held in accordance with our <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/privacy-notice">Privacy Notice</a> and <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/terms-of-use">Terms of Use</a>.',
            termsSupportedCarriers: "Supported Carriers",
            appNotifications: "App Notifications",
            optional: "Optional",
            pushNotifications: "Push Notifications",
            resetPasswordTitle: "Reset your password",
            updatePasswordTitle: "Update your password",
            youRequestedAChange: "you requested a change…",
            resetPasswordLinkDisclaimer:
                "This link will expire after 30 minutes or after you change your password. Your existing password will still work until you reset it. If you didn't request that your password be reset (or remember your old password), then simply ignore this email.",
            needHelpLetsChat: "Need help? Let's chat.",
            liveChat: "Live Chat",
            emailUs: "Email Us",
            privacyNotices: "Privacy Notices",
            signUpForEmail: "Sign Up For Email",
            addToAddressBook: "Add [ae@notifications.ae.com] to your address book.",
            preferencesMessage:
                "Get an exclusive offer when you sign up, plus inside access to even more offers, new arrivals, style tips and more.",
            birthdayMessage: "Share your birthday and get a bonus reward every year!",
            birthMonth: "Month",
            aerieTexts: "Aerie Texts",
            aeTexts: "AE Texts",
            textSignup: "Sign up for texts — get (a bonus!) 15% off",
            preferences: "Sign up for emails — get 10% off",
            emailSignup: "Email Signup",
            aerieEmails: "Aerie Emails",
            aeEmails: "AE Emails",
            birthDay: "Day",
            january: "January",
            february: "February",
            march: "March",
            april: "April",
            may: "May",
            june: "June",
            july: "July",
            august: "August",
            september: "September",
            october: "October",
            november: "November",
            december: "December",
            ageConsentMessage: "I am at least 16 years old.",
            termsFirstParagraphIntl: "Some other message",
            birthday: "Birthday",
            learnMore: "Learn More",
            emailSentMessage:
                "<span class='message-header'>Email sent!</span> <span class='message-one'>Check your email for a link to reset your password.</span> <span class='message-two'>Still need help? Contact <a id='customer-service' class='csc-link' target='_parent' href='{0}/{1}/{2}/content/help/contact-us'>Customer Service</a></span>",
            forgotPasswordSuccessMessage:
                "Check your email for a link to reset your password.",
            createPasswordSuccessMessage:
                "Check your email for a link to set your password.",
            expiredActionMessage: "Action expired. Please continue with login now.",
            accountHasBeenUpdated: "Your account has been updated.",
            continueShopping: "Continue shopping",
            pageExpiredTitle: "Link Expired",
            expiredActionTokenNoSessionMessage:
                "The reset link you are trying to use has either expired or has been used in the past.",
            expiredActionTokenNoSessionMessageCopy:
                "If you still need to set your password, enter your email address below and we'll send you a new link.",
            expiredActionTokenNoSessionMessageNeedHelp:
                "Need help? Contact Customer Service at 1 (888) 232-4535 or <a id='customer-service' class='csc-link' target='_blank' href='{0}/{1}/{2}/content/help/contact-us'>Live Chat</a>.",
            invalidPasswordMessage:
                "Please enter a password that contains 8-25 characters with at least one letter and one number.",
            doClickHere: "Click here",
            expiredActionTokenNoSessionMessageTail:
                "if you still need to reset your password to return to Sign In and request a new link.",
            smsOTPLogin: "Text a code to",
            emailOTPLogin: "Email a code to {0}",
            passwordLogin: "Password",
            loginSelect: "Choose a sign in method",
            loginSelectKeyframe: "Choose a verification method",
            doLogIn: "Continue",
            otpSelectDescription:
                "Verify with a one-time code to update your email or phone number.<br><br>Choose how to get your code:",
            otpSelectDescriptionMfaEnable:
                "Keep your account safe with a one-time code whenever you sign in from a new location.<br><br>Choose how to get your code:",
            otpSelectDescriptionMfaDisable:
                "To turn off two-step verification, choose how to get your one-time code below.",
            mobileNumberNotProvided: "Phone number not provided",
            doDisableMFA: "Disable Two-Factor Authentication",
            doEnableMFA: "Enable Two-Factor Authentication",
            doVerify: "Verify",
            doSendCode: "Send Code",
            invalidOTPDefault: "Invalid access code.",
            invalidCode: "Verification code does not match. Please try again.",
            enterYourPassword: "Enter your password",
            userDoesNotExist:
                "This email isn't linked to an active account. Try again or <a href='{0}' class='csc-link-error'>create a new account</a>.",
            emailExistsMessage:
                "This email address is already in use.<a href='{0}' class='csc-link-error js-sign-in-modal' style='margin: 0 10px;'>Sign In</a> <a href='{1}' class='csc-link-error js-reset-password-link'>Reset Password</a>",
            emailAlreadyInUseMatch: "already in use",
            passwordNotConfigured:
                "<a href='{0}' class='csc-link-error'>Create a password</a> now to finish setting up your Real Rewards account.",
            authCodeInvalid: "Verification code does not match. Please try again.",
            authCodeExpired: "Your code has timed out. Resend code to get a new one.",
            basePrefixLink: "${properties.legalBasePrefixLink}",
            authCodeMaxAttemptsExceeded:
                "You've exceeded the maximum number of codes you can request in 30 minutes.<br/>Still need help? Contact <a id='customer-service' rel='noopener noreferrer' class='csc-link max-attempts-exceeded' target='_blank' href='{0}/{1}/{2}/content/help/contact-us'>Customer Service</a>.",
            accountLockedBruteForce:
                "Hold up, there's a problem. Looks like you're having trouble with your login. We locked your account for {0} minutes just to be safe.",
            accountLockoutWarning:
                "The entered username or password is incorrect and you have 1 more attempt before you get locked out of your account.",
            invalidPasswordHistoryMessage:
                "Your new password cannot match your previous three passwords.",
            newCodeSentMessage:
                "<span class='message-header'>New code sent!</span> <span class='message-one'>A new verification code has been sent to your chosen delivery method.</span>",
            passwordAlreadyExists: "Password already exists for this account."
            
        },
        "en-MX": {
            lastName: "Surname",
            termsFinalMessage:
                'Real Rewards is for Mexico customers only. By creating an account, you affirm that you have read, understood, and consent to the <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/privacy-notice">Privacy Notices</a> and <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/terms-of-use">Terms of Use</a>.',

            loginAccountTitle: "Sign In",
            emailForgotTitle: "Forgot Password",
            registerTitle: "Create Account",
            doRegister: "Create Account",
            rrPerksHeader: "Earn 4% back -- or more!*",
            rrPerksTitle: "Shop. Get rewarded. Every time.",
            rrPerksDesc: "Plus shipping perks & so much more.",
            missingFirstNameMessage: "Please enter your first name.",
            invalidUserMessage: "Your email and password are incorrect.",
            invalidEmailMessage: "Please enter a valid email address.",
            missingLastNameMessage: "Please enter your last name.",
            missingEmailMessage: "Please enter your email address.",
            missingPasswordMessage: "Please enter your password.",
            missingConfirmPasswordMessage: "Please enter your password once again.",
            noConfirmPasswordMatchMessage:
                "Please confirm the two passwords you have entered match.",
            missingBirthMonthMessage: "Please enter your birth month.",
            missingBirthDayMessage: "Please enter your birthday.",
            passwordWithOutValidation:
                "Please enter a password that contains 8-25 characters with at least one letter and one number.",
            missingPostalCode: "Please enter your zip/postal code.",
            invalidPostalCode:
                "Please enter a valid US, Canadian or Puerto Rico zip/postal code.",
            missingPhoneNumber: "Please enter your Phone Number.",
            invalidPhoneNumber: "Please enter a valid Phone Number.",
            invalidDateMessage: "Please enter valid day.",
            missingFormInput: "Please enter a value.",
            loginPasswordRequirements: "8-25 Characters",
            forgotPassword: "Forgot Password?",
            forgotPasswordTitle: "Forgot password",
            forgotPasswordMessage: "We'll email you a reset link.",
            missingUsernameMessage: "Please enter your email address.",
            doSend: "Send Reset Link",
            doEdit: "Edit",
            doSave: "Save",
            doSetPassword: "Set Password",
            doSendLink: "Send Link",
            sendNewLink: "Send New Link",
            doResendCode: "Resend Code",
            doResendCodeTimer: "Resend code in {0}s",
            otpInputFormEmail: "Enter the code sent to your email",
            otpInputFormSMS: "Enter the code sent to (•••) •••-{0}",
            otpInputFormSMSFallback: "Enter the code sent to your phone",
            rememberMeTooltip:
                "Stay signed in on this device for faster access. For your security, only select this on a personal or trusted device.",
            keepMeSignedIn: "Keep me signed in",
            createAccountMessage:
                "Earn 4% back (or more!) in rewards on every purchase, plus shipping perks & more.",
            createAccountAction: "Sign Up — It's Free!",
            createANewPasswordMessage:
                "Enter the email you provided in-store. We'll send a one-time code to confirm your identity and create a password.",
            createAPasswordMessage: "Signed up for Real Rewards in-store?",
            createAPassword: "Create a Password",
            createAPasswordTitle: "Create a password",
            enableFaceId: "Enable FaceId",
            updatePasswordDescription:
                "8-25 characters including one letter and one number, and different from your last 5 passwords",
            username: "Username",
            password: "Password",
            passwordRequirements: "8-25 characters including one letter and one number",
            passwordNew: "New Password",
            passwordConfirm: "Confirm Password",
            passwordPlaceholder: "Password",
            email: "Email",
            firstName: "First Name",
            postalCode: "Zip Code",
            phoneNumber: "Phone Number",
            phoneNumberMessage:
                "Get easier account & rewards access. Don't worry, we won't text you!",
            termsText:
                'I accept the Real Rewards <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/terms-conditions">Terms & Conditions</a>, and consent to the data collection practices outlined in the <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/privacy-notice">Privacy Notice</a>, including the <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/real-rewards-information">California Notice of Financial Incentive</a>.',
            termsFirstParagraph:
                "We'll send email and/or texts to your contact info above. Offer valid for new email and text subscribers only. By selecting AE and/or Aerie texts, you are providing consent to receive recurring mobile marketing text messages from AE and/or Aerie at the mobile number you have provided above. You agree that messages may be sent using an auto dialer. Consent is not required to purchase. Message and data rates may apply. <a href='{0}/{1}/{2}/content/help/shipping-handling' class='terms-supported-carriers' target='_blank' rel='noopener noreferrer'>Supported Carriers</a>",
            termsSecondParagraph:
                'Text "HELP" for help or "STOP" to unsubscribe at any time to 32453. Any information you provide will be held in accordance with our <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/privacy-notice">Privacy Notice</a> and <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/terms-of-use">Terms of Use</a>.',
            termsSupportedCarriers: "Supported Carriers",
            appNotifications: "App Notifications",
            optional: "Optional",
            pushNotifications: "Push Notifications",
            resetPasswordTitle: "Reset your password",
            updatePasswordTitle: "Update your password",
            youRequestedAChange: "you requested a change…",
            resetPasswordLinkDisclaimer:
                "This link will expire after 30 minutes or after you change your password. Your existing password will still work until you reset it. If you didn't request that your password be reset (or remember your old password), then simply ignore this email.",
            needHelpLetsChat: "Need help? Let's chat.",
            liveChat: "Live Chat",
            emailUs: "Email Us",
            privacyNotices: "Privacy Notices",
            signUpForEmail: "Sign Up For Email",
            addToAddressBook: "Add [ae@notifications.ae.com] to your address book.",
            preferencesMessage:
                "Get an exclusive offer when you sign up, plus inside access to even more offers, new arrivals, style tips and more.",
            birthdayMessage: "Share your birthday and get a bonus reward every year!",
            birthMonth: "Month",
            aerieTexts: "Aerie Texts",
            aeTexts: "AE Texts",
            textSignup: "Sign up for texts — get (a bonus!) 15% off",
            preferences: "Sign up for emails — get 10% off",
            emailSignup: "Email Signup",
            aerieEmails: "Aerie Emails",
            aeEmails: "AE Emails",
            birthDay: "Day",
            january: "January",
            february: "February",
            march: "March",
            april: "April",
            may: "May",
            june: "June",
            july: "July",
            august: "August",
            september: "September",
            october: "October",
            november: "November",
            december: "December",
            ageConsentMessage: "I am at least 16 years old.",
            termsFirstParagraphIntl: "Some other message",
            birthday: "Birthday",
            learnMore: "Learn More",
            emailSentMessage:
                "<span class='message-header'>Email sent!</span> <span class='message-one'>Check your email for a link to reset your password.</span> <span class='message-two'>Still need help? Contact <a id='customer-service' class='csc-link' target='_parent' href='{0}/{1}/{2}/content/help/contact-us'>Customer Service</a></span>",
            forgotPasswordSuccessMessage:
                "Check your email for a link to reset your password.",
            createPasswordSuccessMessage:
                "Check your email for a link to set your password.",
            expiredActionMessage: "Action expired. Please continue with login now.",
            accountHasBeenUpdated: "Your account has been updated.",
            continueShopping: "Continue shopping",
            pageExpiredTitle: "Link Expired",
            expiredActionTokenNoSessionMessage:
                "The reset link you are trying to use has either expired or has been used in the past.",
            expiredActionTokenNoSessionMessageCopy:
                "If you still need to set your password, enter your email address below and we'll send you a new link.",
            expiredActionTokenNoSessionMessageNeedHelp:
                "Need help? Contact Customer Service at 1 (888) 232-4535 or <a id='customer-service' class='csc-link' target='_blank' href='{0}/{1}/{2}/content/help/contact-us'>Live Chat</a>.",
            invalidPasswordMessage:
                "Please enter a password that contains 8-25 characters with at least one letter and one number.",
            doClickHere: "Click here",
            expiredActionTokenNoSessionMessageTail:
                "if you still need to reset your password to return to Sign In and request a new link.",
            smsOTPLogin: "Text a code to",
            emailOTPLogin: "Email a code to {0}",
            passwordLogin: "Password",
            loginSelect: "Choose a sign in method",
            loginSelectKeyframe: "Choose a verification method",
            doLogIn: "Continue",
            otpSelectDescription:
                "Verify with a one-time code to update your email or phone number.<br><br>Choose how to get your code:",
            otpSelectDescriptionMfaEnable:
                "Keep your account safe with a one-time code whenever you sign in from a new location.<br><br>Choose how to get your code:",
            otpSelectDescriptionMfaDisable:
                "To turn off two-step verification, choose how to get your one-time code below.",
            mobileNumberNotProvided: "Phone number not provided",
            doDisableMFA: "Disable Two-Factor Authentication",
            doEnableMFA: "Enable Two-Factor Authentication",
            doVerify: "Verify",
            doSendCode: "Send Code",
            invalidOTPDefault: "Invalid access code.",
            invalidCode: "Verification code does not match. Please try again.",
            enterYourPassword: "Enter your password",
            userDoesNotExist:
                "This email isn't linked to an active account. Try again or <a href='{0}' class='csc-link-error'>create a new account</a>.",
            emailExistsMessage:
                "This email address is already in use.<a href='{0}' class='csc-link-error js-sign-in-modal' style='margin: 0 10px;'>Sign In</a> <a href='{1}' class='csc-link-error js-reset-password-link'>Reset Password</a>",
            emailAlreadyInUseMatch: "already in use",
            passwordNotConfigured:
                "<a href='{0}' class='csc-link-error'>Create a password</a> now to finish setting up your Real Rewards account.",
            authCodeInvalid: "Verification code does not match. Please try again.",
            authCodeExpired: "Your code has timed out. Resend code to get a new one.",
            basePrefixLink: "${properties.legalBasePrefixLink}",
            authCodeMaxAttemptsExceeded:
                "You've exceeded the maximum number of codes you can request in 30 minutes.<br/>Still need help? Contact <a id='customer-service' rel='noopener noreferrer' class='csc-link max-attempts-exceeded' target='_blank' href='{0}/{1}/{2}/content/help/contact-us'>Customer Service</a>.",
            accountLockedBruteForce:
                "Hold up, there's a problem. Looks like you're having trouble with your login. We locked your account for {0} minutes just to be safe.",
            accountLockoutWarning:
                "The entered username or password is incorrect and you have 1 more attempt before you get locked out of your account.",
            invalidPasswordHistoryMessage:
                "Your new password cannot match your previous three passwords.",
            newCodeSentMessage:
                "<span class='message-header'>New code sent!</span> <span class='message-one'>A new verification code has been sent to your chosen delivery method.</span>",
            passwordAlreadyExists: "Password already exists for this account."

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
            missingFirstNameMessage: "Veuillez saisir votre prénom.",
            invalidUserMessage: "Veuillez saisir votre adresse e-mail.",
            invalidEmailMessage: "Veuillez saisir une adresse e-mail valide.",
            missingLastNameMessage: "Veuillez saisir votre nom de famille.",
            missingEmailMessage: "Veuillez saisir votre adresse e-mail.",
            missingPasswordMessage: "Veuillez saisir votre mot de passe.",
            missingConfirmPasswordMessage:
                "Veuillez saisir à nouveau votre mot de passe.",
            noConfirmPasswordMatchMessage:
                "Veuillez confirmer que les deux mots de passe que vous avez saisis correspondent.",
            missingBirthMonthMessage: "Entrez votre mois d'anniversaire.",
            missingBirthDayMessage: "Entrez votre date de naissance.",
            invalidDateMessage: "Veuillez saisir un jour valide.",
            passwordWithOutValidation:
                "Veuillez saisir un mot de passe contenant entre 8 et 25 caractères avec au moins une lettre et un chiffre.",
            missingPostalCode: "Veuillez saisir votre code postal.",
            invalidPostalCode:
                "Veuillez saisir un code postal valide des États-Unis, du Canada ou de Porto Rico.",
            invalidPhoneNumber: "Veuillez saisir un numéro de téléphone valide.",
            missingPhoneNumber: "Veuillez saisir votre numéro de téléphone.",
            missingFormInput: "Veuillez saisir une valeur.",
            loginPasswordRequirements: "8 à 25 caractères",
            forgotPassword: "Mot de passe oublié?",
            forgotPasswordTitle: "Mot de passe oublié",
            forgotPasswordMessage: "Nous vous enverrons un lien pour le réinitialiser.",
            missingUsernameMessage: "Veuillez saisir votre adresse e-mail.",
            doSend: "Envoyer le lien de réinitialisation",
            doEdit: "Modifier",
            doSave: "Enregistrer",
            doSetPassword: "Définir le mot de passe",
            doSendLink: "Envoyer lien",
            sendNewLink: "Envoyer un nouveau lien",
            rememberMeTooltip:
                "Restez connecté sur cet appareil pour un accès plus rapide. Pour votre sécurité, ne sélectionnez cette option que sur un appareil personnel ou de confiance.",
            keepMeSignedIn: "Rester connecté",
            createAccountMessage:
                "Obtenez 4 % de remise en argent (ou plus!) en récompenses sur chaque achat, plus des avantages sur la livraison et bien plus encore.",
            createAccountAction: "Inscrivez-vous, c'est gratuit!",
            createANewPasswordMessage:
                "Veuillez saisir l'adresse e-mail que vous avez fournie en magasin. Nous vous enverrons un code à usage unique pour confirmer votre identité et créer un mot de passe.",
            createAPasswordMessage: "Vous êtes inscrit à Real Rewards en magasin?",
            createAPassword: "Créer un mot de passe",
            createAPasswordTitle: "Créer un mot de passe",
            enableFaceId: "Activer FaceId",
            updatePasswordDescription: "8 à 25 caractères, dont une lettre et un chiffre",
            username: "Nom d'utilisateur",
            password: "Mot de passe",
            passwordRequirements: "8 à 25 caractères, dont une lettre et un chiffre",
            passwordNew: "Mot de passe",
            passwordConfirm: "Confirmer le mot de passe",
            passwordPlaceholder: "Mot de passe",
            email: "E-mail",
            firstName: "Prénom",
            lastName: "Nom de famille",
            postalCode: "Code postal",
            phoneNumber: "Numéro de téléphone",
            phoneNumberMessage:
                "Accédez plus facilement à votre compte et à vos récompenses. Ne vous inquiétez pas, nous ne vous enverrons pas de SMS!",
            termsText:
                "J'accepte les <a target='_blank' rel='noopener noreferrer' href='{0}/{1}/{2}/content/help/terms-conditions'>conditions générales</a> de Real Rewards et je consens aux pratiques de collecte de données décrites dans l'<a target='_blank' rel='noopener noreferrer' href='{0}/{1}/{2}/content/help/privacy-notice'>avis de confidentialité</a>, y compris l'<a target='_blank' rel='noopener noreferrer' href='{0}/{1}/{2}/content/help/real-rewards-information'>avis d'incitation financière de Californie</a>.",
            termsFirstParagraph:
                "Nous enverrons des e-mails et/ou des SMS à vos coordonnées ci-dessus. Offre valable uniquement pour les nouveaux abonnés aux e-mails et aux SMS. En sélectionnant les SMS AE et/ou Aerie, vous consentez à recevoir des messages texte marketing mobiles récurrents d'AE et/ou d'Aerie au numéro de portable que vous avez fourni ci-dessus. Vous acceptez que les messages puissent être envoyés à l'aide d'un composeur automatique. Le consentement n'est pas requis pour acheter. Des tarifs de messages et de données peuvent s'appliquer.",
            termsSecondParagraph: `Envoyez "HELP" pour obtenir de l'aide ou "STOP" pour vous désabonner à tout moment au 32453. Toutes les informations que vous fournissez seront conservées conformément à notre avis de confidentialité et à nos conditions d'utilisation.`,
            termsSupportedCarriers: "Opérateurs pris en charge",
            termsFinalMessage: `Real Rewards est réservé aux clients américains et canadiens. En créant un compte, vous affirmez avoir lu, compris et accepté les conditions d'utilisation. <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/terms-of-use">Conditions d'utilisation</a>.`,
            appNotifications: "Notifications de l'application",
            optional: "Facultatif",
            pushNotifications: "Notifications push",
            resetPasswordTitle: "Réinitialisez votre mot de passe",
            updatePasswordTitle: "Mettez à jour votre mot de passe",
            youRequestedAChange: "vous avez demandé un changement…",
            resetPasswordLinkDisclaimer:
                "Ce lien expirera dans 5 minutes ou après que vous ayez changé votre mot de passe. Votre mot de passe existant fonctionnera toujours jusqu'à ce que vous le réinitialisiez. Si vous n'avez pas demandé la réinitialisation de votre mot de passe (ou si vous vous souvenez de votre ancien mot de passe), ignorez simplement cet e-mail.",
            needHelpLetsChat: "Besoin d'aide? Clavardons.",
            liveChat: "Clavardage en direct",
            emailUs: "Envoyez-nous un e-mail",
            privacyNotices: "Avis de confidentialité",
            signUpForEmail:
                "Inscrivez-vous aux e-mail et bénéficiez de 10 % de réduction",
            addToAddressBook:
                "Ajoutez [ae@notifications.ae.com] à votre carnet d'adresses.",
            preferences: "Inscrivez-vous aux e-mail et bénéficiez de 10 % de réduction",
            preferencesMessage:
                "Obtenez une offre exclusive lors de votre inscription, ainsi qu'un accès privilégié à encore plus d'offres, de nouveautés, de conseils de style et bien plus encore.",
            birthdayMessage:
                "Partagez votre date d'anniversaire et recevez une récompense bonus chaque année !",
            birthMonth: "Mois",
            aerieTexts: "Messages texte Aerie",
            aeTexts: "Messages texte AE",
            textSignup:
                "Inscrivez-vous pour recevoir des SMS et bénéficiez d'une réduction de 15 % (en bonus !)",
            emailSignup:
                "Inscrivez-vous pour recevoir des e-mails et bénéficiez d'une réduction de 10 %.",
            aerieEmails: "Courriels Aerie",
            aeEmails: "Courriels AE",
            birthDay: "Jour",
            january: "Janvier",
            february: "Février",
            march: "Mars",
            april: "Avril",
            may: "Mai",
            june: "Juin",
            july: "Juillet",
            august: "Août",
            september: "Septiembre",
            october: "Octobre",
            november: "Novembre",
            december: "Décembre",
            birthday: "Anniversaire",
            learnMore: "En savoir plus",
            emailSentMessage:
                "<span class='message-header'>E-mail envoyé!</span> <span class='message-one'>Consultez votre e-mail pour un lien pour réinitialiser votre mot de passe.</span> <span class='message-two'>Besoin d'aide? Contacter le <a id='customer-service' class='csc-link' target='_parent' href='{0}/{1}/{2}/content/help/contact-us'>service client</a></span>",
            forgotPasswordSuccessMessage:
                "Consultez votre e-mail pour un lien pour réinitialiser votre mot de passe.",
            createPasswordSuccessMessage:
                "Consultez votre e-mail pour un lien pour définir votre mot de passe.",
            invalidPasswordMessage: "Veuillez saisir votre adresse e-mail.",
            doClickHere: "Cliquez ici",
            expiredActionMessage: "Action expired. Please continue with login now.",
            accountHasBeenUpdated: "Your account has been updated.",
            continueShopping: "Continue shopping",
            expiredActionTokenNoSessionMessage:
                "Le lien de réinitialisation que vous essayez d'utiliser a expiré ou a déjà été utilisé.",
            expiredActionTokenNoSessionMessageTail:
                "si vous avez toujours besoin de réinitialiser votre mot de passe pour revenir à la page de connexion et demander un nouveau lien.",
            pageExpiredTitle: "Lien expiré",
            expiredActionTokenNoSessionMessageCopy:
                "Si vous devez toujours définir votre mot de passe, saisissez votre adresse e-mail ci-dessous et nous vous enverrons un nouveau lien.",
            expiredActionTokenNoSessionMessageNeedHelp:
                "Besoin d'aide? Contactez le service client au 1 (888) 232-4535 ou par <a id='customer-service' class='csc-link' target='_blank' href='{0}/{1}/{2}/content/help/contact-us'>Chat en Direct</a>.",
            loginSelect: "Choisissez une méthode de connexion",
            loginSelectKeyframe: "Choisissez une méthode de vérification",
            doLogIn: "Continuer",
            otpInputFormEmail: "Veuillez saisir le code envoyé à votre adresse e-mail.",
            otpInputFormSMS: "Veuillez saisir le code envoyé au {0}",
            otpInputFormSMSFallback: "Veuillez saisir le code envoyé sur votre téléphone",
            doResendCodeTimer: "Renvoyer le code dans",
            doResendCode: "Renvoyer le Code",
            otpSelectDescription:
                "Vérifiez avec un code à usage unique pour mettre à jour votre e-mail ou votre numéro de téléphone.<br><br>Choisissez comment obtenir votre code :",
            otpSelectDescriptionMfaEnable:
                "Protégez votre compte avec un code à usage unique chaque fois que vous vous connectez à partir d'un nouvel emplacement.<br><br>Choisissez comment obtenir votre code :",
            otpSelectDescriptionMfaDisable:
                "Pour désactiver la vérification en deux étapes, choisissez comment recevoir votre code à usage unique ci-dessous.",
            mobileNumberNotProvided: "Numéro de téléphone non fourni",
            doDisableMFA: "Désactiver l'authentification à deux facteurs",
            doEnableMFA: "Activer l'authentification à deux facteurs",
            doVerify: "Vérifier",
            doSendCode: "Envoyer le code",
            invalidOTPDefault: "Code d'accès non valide.",
            invalidCode:
                "Le code de vérification ne correspond pas. Veuillez réessayer.",
            enterYourPassword: "Saisissez votre mot de passe",
            userDoesNotExist:
                "Cet e-mail n'est pas lié à un compte actif. Réessayez ou <a href='{0}' class='csc-link-error'>créez un nouveau compte</a>.",
            emailExistsMessage:
                'Cette adresse e-mail est déjà utilisée. <a href="{0}" class="csc-link-error js-sign-in-modal" style="margin: 0 10px;">Se connecter</a> <a href="{1}" class="csc-link-error js-reset-password-link">Réinitialiser le mot de passe</a>',
            emailAlreadyInUseMatch: "déjà utilisé",
            ageConsentMessage: "J'ai au moins 16 ans.",
            termsFirstParagraphIntl: "Un autre message",
            passwordNotConfigured:
                '<a href="{0}" class="csc-link-error">Créez un mot de passe</a> maintenant pour terminer la configuration de votre compte Real Rewards.',
            authCodeInvalid:
                "Le code de vérification ne correspond pas. Veuillez réessayer.",
            authCodeExpired:
                "Votre code a expiré. Renvoyez le code pour en obtenir un nouveau.",
            basePrefixLink: "${properties.legalBasePrefixLink}",
            authCodeMaxAttemptsExceeded:
                "<span class='message-one'>Vous avez dépassé le nombre maximal de codes que vous pouvez demander en 30 minutes.</span>Besoin d'aide ? Contactez le <a id='customer-service' rel='noopener noreferrer' class='csc-link max-attempts-exceeded' target='_blank' href='{0}/{1}/{2}/content/help/contact-us'>Service client</a>.",
            accountLockedBruteForce:
                "Il semble que vous ayez des difficultés à vous connecter. Nous avons bloqué votre compte pendant {0} minutes par mesure de sécurité.",
            accountLockoutWarning:
                "Le nom d'utilisateur ou le mot de passe saisi est incorrect et il vous reste 1 tentative avant que votre compte ne soit bloqué.",
            invalidPasswordHistoryMessage:
                "Votre nouveau mot de passe ne peut pas correspondre à vos trois derniers mots de passe.",
            newCodeSentMessage:
                "<span class='message-header'>Nouveau code envoyé !</span> <span class='message-one'>Un nouveau code de vérification a été envoyé à votre méthode de livraison choisie.</span>",
            emailOTPLogin: "Envoyer un code par e-mail à {0}",
            passwordLogin: "Mot de passe",
            smsOTPLogin: "Envoyer un code par SMS à",
            passwordAlreadyExists: "Un mot de passe existe déjà pour ce compte."
        },
        "fr-CA": {
            updatePasswordDescription:
                "8 à 25 caractères, dont une lettre et un chiffre, et différent de vos 5 derniers mots de passe",
            passwordNew: "Nouveau mot de passe",
            termsFinalMessage:
                "Real Rewards est réservé aux clients américains et canadiens. En créant un compte, vous affirmez avoir lu, compris et accepté les conditions d'utilisation. <a target='_blank' rel='noopener noreferrer' href='{0}/{1}/{2}/content/help/terms-of-use'>Conditions d'utilisation</a>.",
            resetPasswordTitle: "Réinitialisez votre mot de passe.",
            updatePasswordTitle: "Mettez à jour votre mot de passe.",
            authCodeMaxAttemptsExceeded:
                "Vous avez dépassé le nombre maximal de codes que vous pouvez demander en 30 minutes.<br/>Besoin d'aide ? Contactez le <a id='customer-service' rel='noopener noreferrer' class='csc-link max-attempts-exceeded' target='_blank' href='{0}/{1}/{2}/content/help/contact-us'>Service client</a>.",
            accountLockedBruteForce:
                "Un instant, un problème est survenu. Il semble que vous rencontriez des difficultés pour vous connecter. Par mesure de sécurité, nous avons bloqué votre compte pendant {0} minutes.",


            loginAccountTitle: "Se connecter",
            emailForgotTitle: "Mot de passe oublié",
            registerTitle: "Créer un compte",
            doRegister: "Créer un compte",
            rrPerksHeader: "Obtenez 4 % de remise en argent, ou plus!<span>*</span>",
            rrPerksTitle:
                "Faites vos achats. Recevez des récompenses. À&nbsp;chaque&nbsp;fois.",
            rrPerksDesc: "Plus des avantages sur la livraison et bien plus encore.",
            missingFirstNameMessage: "Veuillez saisir votre prénom.",
            invalidUserMessage: "Veuillez saisir votre adresse e-mail.",
            invalidEmailMessage: "Veuillez saisir une adresse e-mail valide.",
            missingLastNameMessage: "Veuillez saisir votre nom de famille.",
            missingEmailMessage: "Veuillez saisir votre adresse e-mail.",
            missingPasswordMessage: "Veuillez saisir votre mot de passe.",
            missingConfirmPasswordMessage:
                "Veuillez saisir à nouveau votre mot de passe.",
            noConfirmPasswordMatchMessage:
                "Veuillez confirmer que les deux mots de passe que vous avez saisis correspondent.",
            missingBirthMonthMessage: "Entrez votre mois d'anniversaire.",
            missingBirthDayMessage: "Entrez votre date de naissance.",
            invalidDateMessage: "Veuillez saisir un jour valide.",
            passwordWithOutValidation:
                "Veuillez saisir un mot de passe contenant entre 8 et 25 caractères avec au moins une lettre et un chiffre.",
            missingPostalCode: "Veuillez saisir votre code postal.",
            invalidPostalCode:
                "Veuillez saisir un code postal valide des États-Unis, du Canada ou de Porto Rico.",
            invalidPhoneNumber: "Veuillez saisir un numéro de téléphone valide.",
            missingPhoneNumber: "Veuillez saisir votre numéro de téléphone.",
            missingFormInput: "Veuillez saisir une valeur.",
            loginPasswordRequirements: "8 à 25 caractères",
            forgotPassword: "Mot de passe oublié?",
            forgotPasswordTitle: "Mot de passe oublié",
            forgotPasswordMessage: "Nous vous enverrons un lien pour le réinitialiser.",
            missingUsernameMessage: "Veuillez saisir votre adresse e-mail.",
            doSend: "Envoyer le lien de réinitialisation",
            doEdit: "Modifier",
            doSave: "Enregistrer",
            doSetPassword: "Définir le mot de passe",
            doSendLink: "Envoyer lien",
            sendNewLink: "Envoyer un nouveau lien",
            rememberMeTooltip:
                "Restez connecté sur cet appareil pour un accès plus rapide. Pour votre sécurité, ne sélectionnez cette option que sur un appareil personnel ou de confiance.",
            keepMeSignedIn: "Rester connecté",
            createAccountMessage:
                "Obtenez 4 % de remise en argent (ou plus!) en récompenses sur chaque achat, plus des avantages sur la livraison et bien plus encore.",
            createAccountAction: "Inscrivez-vous, c'est gratuit!",
            createANewPasswordMessage:
                "Veuillez saisir l'adresse e-mail que vous avez fournie en magasin. Nous vous enverrons un code à usage unique pour confirmer votre identité et créer un mot de passe.",
            createAPasswordMessage: "Vous êtes inscrit à Real Rewards en magasin?",
            createAPassword: "Créer un mot de passe",
            createAPasswordTitle: "Créer un mot de passe",
            enableFaceId: "Activer FaceId",
            username: "Nom d'utilisateur",
            password: "Mot de passe",
            passwordRequirements: "8 à 25 caractères, dont une lettre et un chiffre",
            passwordConfirm: "Confirmer le mot de passe",
            passwordPlaceholder: "Mot de passe",
            email: "E-mail",
            firstName: "Prénom",
            lastName: "Nom de famille",
            postalCode: "Code postal",
            phoneNumber: "Numéro de téléphone",
            phoneNumberMessage:
                "Accédez plus facilement à votre compte et à vos récompenses. Ne vous inquiétez pas, nous ne vous enverrons pas de SMS!",
            termsText:
                "J'accepte les <a target='_blank' rel='noopener noreferrer' href='{0}/{1}/{2}/content/help/terms-conditions'>conditions générales</a> de Real Rewards et je consens aux pratiques de collecte de données décrites dans l'<a target='_blank' rel='noopener noreferrer' href='{0}/{1}/{2}/content/help/privacy-notice'>avis de confidentialité</a>, y compris l'<a target='_blank' rel='noopener noreferrer' href='{0}/{1}/{2}/content/help/real-rewards-information'>avis d'incitation financière de Californie</a>.",
            termsFirstParagraph:
                "Nous enverrons des e-mails et/ou des SMS à vos coordonnées ci-dessus. Offre valable uniquement pour les nouveaux abonnés aux e-mails et aux SMS. En sélectionnant les SMS AE et/ou Aerie, vous consentez à recevoir des messages texte marketing mobiles récurrents d'AE et/ou d'Aerie au numéro de portable que vous avez fourni ci-dessus. Vous acceptez que les messages puissent être envoyés à l'aide d'un composeur automatique. Le consentement n'est pas requis pour acheter. Des tarifs de messages et de données peuvent s'appliquer.",
            termsSecondParagraph: `Envoyez "HELP" pour obtenir de l'aide ou "STOP" pour vous désabonner à tout moment au 32453. Toutes les informations que vous fournissez seront conservées conformément à notre avis de confidentialité et à nos conditions d'utilisation.`,
            termsSupportedCarriers: "Opérateurs pris en charge",
            appNotifications: "Notifications de l'application",
            optional: "Facultatif",
            pushNotifications: "Notifications push",
            youRequestedAChange: "vous avez demandé un changement…",
            resetPasswordLinkDisclaimer:
                "Ce lien expirera dans 5 minutes ou après que vous ayez changé votre mot de passe. Votre mot de passe existant fonctionnera toujours jusqu'à ce que vous le réinitialisiez. Si vous n'avez pas demandé la réinitialisation de votre mot de passe (ou si vous vous souvenez de votre ancien mot de passe), ignorez simplement cet e-mail.",
            needHelpLetsChat: "Besoin d'aide? Clavardons.",
            liveChat: "Clavardage en direct",
            emailUs: "Envoyez-nous un e-mail",
            privacyNotices: "Avis de confidentialité",
            signUpForEmail:
                "Inscrivez-vous aux e-mail et bénéficiez de 10 % de réduction",
            addToAddressBook:
                "Ajoutez [ae@notifications.ae.com] à votre carnet d'adresses.",
            preferences: "Inscrivez-vous aux e-mail et bénéficiez de 10 % de réduction",
            preferencesMessage:
                "Obtenez une offre exclusive lors de votre inscription, ainsi qu'un accès privilégié à encore plus d'offres, de nouveautés, de conseils de style et bien plus encore.",
            birthdayMessage:
                "Partagez votre date d'anniversaire et recevez une récompense bonus chaque année !",
            birthMonth: "Mois",
            aerieTexts: "Messages texte Aerie",
            aeTexts: "Messages texte AE",
            textSignup:
                "Inscrivez-vous pour recevoir des SMS et bénéficiez d'une réduction de 15 % (en bonus !)",
            emailSignup:
                "Inscrivez-vous pour recevoir des e-mails et bénéficiez d'une réduction de 10 %.",
            aerieEmails: "Courriels Aerie",
            aeEmails: "Courriels AE",
            birthDay: "Jour",
            january: "Janvier",
            february: "Février",
            march: "Mars",
            april: "Avril",
            may: "Mai",
            june: "Juin",
            july: "Juillet",
            august: "Août",
            september: "Septiembre",
            october: "Octobre",
            november: "Novembre",
            december: "Décembre",
            birthday: "Anniversaire",
            learnMore: "En savoir plus",
            emailSentMessage:
                "<span class='message-header'>E-mail envoyé!</span> <span class='message-one'>Consultez votre e-mail pour un lien pour réinitialiser votre mot de passe.</span> <span class='message-two'>Besoin d'aide? Contacter le <a id='customer-service' class='csc-link' target='_parent' href='{0}/{1}/{2}/content/help/contact-us'>service client</a></span>",
            forgotPasswordSuccessMessage:
                "Consultez votre e-mail pour un lien pour réinitialiser votre mot de passe.",
            createPasswordSuccessMessage:
                "Consultez votre e-mail pour un lien pour définir votre mot de passe.",
            invalidPasswordMessage: "Veuillez saisir votre adresse e-mail.",
            doClickHere: "Cliquez ici",
            expiredActionMessage: "Action expired. Please continue with login now.",
            accountHasBeenUpdated: "Your account has been updated.",
            continueShopping: "Continue shopping",
            expiredActionTokenNoSessionMessage:
                "Le lien de réinitialisation que vous essayez d'utiliser a expiré ou a déjà été utilisé.",
            expiredActionTokenNoSessionMessageTail:
                "si vous avez toujours besoin de réinitialiser votre mot de passe pour revenir à la page de connexion et demander un nouveau lien.",
            pageExpiredTitle: "Lien expiré",
            expiredActionTokenNoSessionMessageCopy:
                "Si vous devez toujours définir votre mot de passe, saisissez votre adresse e-mail ci-dessous et nous vous enverrons un nouveau lien.",
            expiredActionTokenNoSessionMessageNeedHelp:
                "Besoin d'aide? Contactez le service client au 1 (888) 232-4535 ou par <a id='customer-service' class='csc-link' target='_blank' href='{0}/{1}/{2}/content/help/contact-us'>Chat en Direct</a>.",
            loginSelect: "Choisissez une méthode de connexion",
            loginSelectKeyframe: "Choisissez une méthode de vérification",
            doLogIn: "Continuer",
            otpInputFormEmail: "Veuillez saisir le code envoyé à votre adresse e-mail.",
            otpInputFormSMS: "Veuillez saisir le code envoyé au {0}",
            otpInputFormSMSFallback: "Veuillez saisir le code envoyé sur votre téléphone",
            doResendCodeTimer: "Renvoyer le code dans",
            doResendCode: "Renvoyer le Code",
            otpSelectDescription:
                "Vérifiez avec un code à usage unique pour mettre à jour votre e-mail ou votre numéro de téléphone.<br><br>Choisissez comment obtenir votre code :",
            otpSelectDescriptionMfaEnable:
                "Protégez votre compte avec un code à usage unique chaque fois que vous vous connectez à partir d'un nouvel emplacement.<br><br>Choisissez comment obtenir votre code :",
            otpSelectDescriptionMfaDisable:
                "Pour désactiver la vérification en deux étapes, choisissez comment recevoir votre code à usage unique ci-dessous.",
            mobileNumberNotProvided: "Numéro de téléphone non fourni",
            doDisableMFA: "Désactiver l'authentification à deux facteurs",
            doEnableMFA: "Activer l'authentification à deux facteurs",
            doVerify: "Vérifier",
            doSendCode: "Envoyer le code",
            invalidOTPDefault: "Code d'accès non valide.",
            invalidCode:
                "Le code de vérification ne correspond pas. Veuillez réessayer.",
            enterYourPassword: "Saisissez votre mot de passe",
            userDoesNotExist:
                "Cet e-mail n'est pas lié à un compte actif. Réessayez ou <a href='{0}' class='csc-link-error'>créez un nouveau compte</a>.",
            emailExistsMessage:
                'Cette adresse e-mail est déjà utilisée. <a href="{0}" class="csc-link-error js-sign-in-modal" style="margin: 0 10px;">Se connecter</a> <a href="{1}" class="csc-link-error js-reset-password-link">Réinitialiser le mot de passe</a>',
            emailAlreadyInUseMatch: "déjà utilisé",
            ageConsentMessage: "J'ai au moins 16 ans.",
            termsFirstParagraphIntl: "Un autre message",
            passwordNotConfigured:
                '<a href="{0}" class="csc-link-error">Créez un mot de passe</a> maintenant pour terminer la configuration de votre compte Real Rewards.',
            authCodeInvalid:
                "Le code de vérification ne correspond pas. Veuillez réessayer.",
            authCodeExpired:
                "Votre code a expiré. Renvoyez le code pour en obtenir un nouveau.",
            basePrefixLink: "${properties.legalBasePrefixLink}",
            accountLockoutWarning:
                "Le nom d'utilisateur ou le mot de passe saisi est incorrect et il vous reste 1 tentative avant que votre compte ne soit bloqué.",
            invalidPasswordHistoryMessage:
                "Votre nouveau mot de passe ne peut pas correspondre à vos trois derniers mots de passe.",
            newCodeSentMessage:
                "<span class='message-header'>Nouveau code envoyé !</span> <span class='message-one'>Un nouveau code de vérification a été envoyé à votre méthode de livraison choisie.</span>",
            emailOTPLogin: "Envoyer un code par e-mail à {0}",
            passwordLogin: "Mot de passe",
            smsOTPLogin: "Envoyer un code par SMS à",
            passwordAlreadyExists: "Un mot de passe existe déjà pour ce compte."
        },
        es: {
            loginAccountTitle: "Iniciar sesión",
            emailForgotTitle: "Restablecer contraseña",
            registerTitle: "Crear una cuenta",
            doRegister: "Crear una cuenta",
            rrPerksHeader: "Gana un 4 % de vuelta, ¡o más!<span>*</span>",
            rrPerksTitle: "Compra. Obtén recompensas. Siempre.",
            rrPerksDesc: "Además de ventajas de envío y mucho más.",
            missingFirstNameMessage: "Introduce tu nombre.",
            invalidUserMessage: "Tu correo electrónico y tu contraseña son incorrectos.",
            invalidEmailMessage: "Introduce una dirección de correo electrónico válida.",
            missingLastNameMessage: "Introduce tus apellidos.",
            missingEmailMessage: "Introduce tu dirección de correo electrónico.",
            missingPasswordMessage: "Introduce tu contraseña.",
            missingConfirmPasswordMessage: "Vuelve a introducir tu contraseña.",
            noConfirmPasswordMatchMessage:
                "Por favor confirme la contraseña que ha introducido",
            missingBirthMonthMessage: "Introduce tu mes de cumpleaños.",
            missingBirthDayMessage: "Introduce tu fecha de cumpleaños.",
            invalidDateMessage: "Introduce un día válido.",
            passwordWithOutValidation:
                "Por favor, introduce una contraseña que contenga entre 8 y 25 caracteres con al menos una letra y un número.",
            missingPostalCode: "Introduce tu código postal.",
            invalidPostalCode:
                "Por favor, ingrese un código postal válido de Estados Unidos, Canadá o Puerto Rico.",
            invalidPhoneNumber: "Introduce un número de teléfono válido.",
            missingPhoneNumber: "Introduce tu número de teléfono.",
            missingFormInput: "Introduce un valor.",
            loginPasswordRequirements: "8-25 caracteres",
            forgotPassword: "¿Contraseña olvidada?",
            forgotPasswordTitle: "Contraseña olvidada",
            forgotPasswordMessage: "Te enviaremos un enlace para restablecerlo.",
            missingUsernameMessage: "Introduce tu dirección de correo electrónico.",
            doSend: "Enviar enlace de restablecimiento",
            doEdit: "Editar",
            doSave: "Guardar",
            doSetPassword: "Establecer contraseña",
            doSendLink: "Enviar Enlace",
            sendNewLink: "Enviar nuevo enlace",
            doLogIn: "Continuar",
            rememberMeTooltip:
                "Mantén la sesión iniciada en este dispositivo para un acceso más rápido. Por tu seguridad, solo selecciona esta opción en un dispositivo personal o de confianza.",
            keepMeSignedIn: "Mantenerme conectado",
            createAccountMessage:
                "Gana un 4 % de vuelta (¡o más!) en recompensas en cada compra, además de ventajas de envío y mucho más.",
            createAccountAction: "Regístrate, ¡es gratis!",
            createANewPasswordMessage:
                "Introduce la dirección de correo electrónico que proporcionaste en la tienda. Te enviaremos un código de un solo uso para confirmar tu identidad y crear una contraseña.",
            createAPasswordMessage: "¿Te has registrado en Real Rewards en la tienda?",
            createAPassword: "Crear una Contraseña",
            createAPasswordTitle: "Crear una contraseña",
            enableFaceId: "Habilitar FaceId",
            updatePasswordDescription: "8-25 caracteres, incluida una letra y un número",
            username: "Nombre de usuario",
            password: "Contraseña",
            passwordRequirements: "8-25 caracteres, incluida una letra y un número",
            passwordNew: "Contraseña",
            passwordConfirm: "Confirmar contraseña",
            passwordPlaceholder: "Contraseña",
            email: "Correo electrónico",
            firstName: "Nombre",
            lastName: "Apellidos",
            postalCode: "Código postal",
            phoneNumber: "Número de teléfono",
            phoneNumberMessage:
                "Obtén un acceso más fácil a la cuenta y a las recompensas. No te preocupes, ¡no te enviaremos mensajes de texto!",
            termsText:
                'Acepto los <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/terms-conditions">Términos y condiciones</a> de Real Rewards y doy mi consentimiento a las prácticas de recopilación de datos descritas en el <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/privacy-notice">Aviso de privacidad</a>, incluido el <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/real-rewards-information">Aviso de incentivo financiero de California</a>.',
            termsFirstParagraph:
                "Te enviaremos un correo electrónico o mensajes de texto a la información de contacto anterior. Oferta válida solo para nuevos suscriptores de correo electrónico y mensajes de texto. Al seleccionar los mensajes de texto de AE o Aerie, das tu consentimiento para recibir mensajes de texto de marketing móvil recurrentes de AE o Aerie en el número de móvil que has proporcionado anteriormente. Aceptas que los mensajes se pueden enviar mediante un marcador automático. No se requiere el consentimiento para comprar. Se pueden aplicar tarifas de mensajes y datos.",
            termsSecondParagraph:
                'Envía "HELP" para obtener ayuda o "STOP" para cancelar la suscripción en cualquier momento al 32453. Cualquier información que proporciones se tratará de acuerdo con nuestro Aviso de privacidad y Términos de uso.',
            termsSupportedCarriers: "Operadores admitidos",
            termsFinalMessage:
                "Real Rewards es solo para clientes de EE. UU. y Canadá. Al crear una cuenta, afirmas que has leído, entendido y aceptado los Términos de uso.",
            appNotifications: "Notificaciones de la aplicación",
            optional: "Opcional",
            pushNotifications: "Notificaciones push",
            resetPasswordTitle: "Restablecer contraseña",
            updatePasswordTitle: "Actualizar contraseña",
            youRequestedAChange: "solicitaste un cambio…",
            resetPasswordLinkDisclaimer:
                "Este enlace caducará en 5 minutos o después de que cambies tu contraseña. Tu contraseña actual seguirá funcionando hasta que la restablezcas. Si no solicitaste que se restableciera tu contraseña (o recuerdas tu contraseña anterior), simplemente ignora este correo electrónico.",
            needHelpLetsChat: "¿Necesitas ayuda? Hablemos.",
            liveChat: "Chat en vivo",
            emailUs: "Envíanos un correo electrónico",
            privacyNotices: "Avisos de privacidad",
            signUpForEmail: "Suscríbete para recibir correos electrónicos",
            addToAddressBook:
                "Añade [ae@notifications.ae.com] a tu libreta de direcciones.",
            preferences:
                "Suscríbete a nuestros correos electrónicos y obtén un 10% de descuento",
            preferencesMessage:
                "Obtenga una oferta exclusiva al registrarse, además de acceso privilegiado a aún más ofertas, novedades, consejos de estilo y más.",
            birthdayMessage:
                "¡Comparte tu fecha de cumpleaños y recibe una recompensa extra cada año!",
            birthMonth: "Mes",
            aerieTexts: "Mensajes de texto de Aerie",
            aeTexts: "Mensajes de texto de AE",
            textSignup:
                "Regístrate para recibir mensajes de texto y obtén un 15% de descuento (¡de regalo!).",
            emailSignup:
                "Regístrate para recibir correos electrónicos y obtén un 10% de descuento.",
            aerieEmails: "Correos electrónicos de Aerie",
            aeEmails: "Correos electrónicos de AE",
            birthDay: "Día",
            january: "Enero",
            february: "Febrero",
            march: "Marzo",
            april: "Abril",
            may: "Mayo",
            june: "Junio",
            july: "Julio",
            august: "Agosto",
            september: "Septiembre",
            october: "Octubre",
            november: "Noviembre",
            december: "Diciembre",
            ageConsentMessage: "Tengo al menos 16 años.",
            birthday: "Cumpleaños",
            learnMore: "Más información",
            emailSentMessage:
                "<span class='message-header'>¡Correo electrónico enviado!</span> <span class='message-one'>Revisa tu correo electrónico para ver un enlace para restablecer tu contraseña.</span> <span class='message-two'>¿Aún necesitas ayuda? Contacta a <a id='customer-service' class='csc-link' target='_parent' href='{0}/{1}/{2}/content/help/contact-us'>Servicio al Cliente</a></span>",
            forgotPasswordSuccessMessage:
                "Revisa tu correo electrónico para ver un enlace para restablecer tu contraseña.",
            createPasswordSuccessMessage:
                "Revisa tu correo electrónico para ver un enlace para crear tu contraseña.",
            invalidPasswordMessage: "Introduce tu dirección de correo electrónico.",
            doClickHere: "Haga clic aquí",
            expiredActionMessage: "Action expired. Please continue with login now.",
            accountHasBeenUpdated: "Your account has been updated.",
            continueShopping: "Continue shopping",
            expiredActionTokenNoSessionMessage:
                "El enlace de restablecimiento que intentas utilizar ha caducado o ya se ha utilizado anteriormente.",
            expiredActionTokenNoSessionMessageTail:
                "si aún necesitas restablecer tu contraseña para volver a Iniciar sesión y solicitar un nuevo enlace.",
            pageExpiredTitle: "Enlace caducado",
            expiredActionTokenNoSessionMessageCopy:
                "Si aún necesitas establecer tu contraseña, introduce tu correo electrónico a continuación y te enviaremos un nuevo enlace.",
            expiredActionTokenNoSessionMessageNeedHelp:
                "¿Necesitas ayuda? Contacta con el Servicio de Atención al Cliente en el 1 (888) 232-4535 o a través del <a id='customer-service' class='csc-link' target='_blank' href='{0}/{1}/{2}/content/help/contact-us'>Chat en Vivo</a>.",
            loginSelect: "Elige un método para iniciar sesión",
            loginSelectKeyframe: "Elija un método de verificación",
            termsFirstParagraphIntl: "Algún otro mensaje",
            otpInputFormEmail:
                "Introduce el código que te hemos enviado por correo electrónico.",
            otpInputFormSMS: "Introduce el código que te hemos enviado al {0}",
            otpInputFormSMSFallback:
                "Introduce el código que te hemos enviado a tu teléfono",
            doResendCodeTimer: "Reenviar código en",
            doResendCode: "Reenviar Código",
            otpSelectDescription:
                "Verifica con un código de un solo uso para actualizar tu correo electrónico o número de teléfono.<br><br>Elige cómo recibir tu código:",
            otpSelectDescriptionMfaEnable:
                "Mantén tu cuenta segura con un código de un solo uso cada vez que inicies sesión desde una nueva ubicación.<br><br>Elige cómo recibir tu código:",
            otpSelectDescriptionMfaDisable:
                "Para desactivar la verificación en dos pasos, elige cómo recibir tu código de un solo uso a continuación.",
            mobileNumberNotProvided: "Número de teléfono no proporcionado",
            doDisableMFA: "Desactivar la autenticación de dos factores",
            doEnableMFA: "Activar la autenticación de dos factores",
            doVerify: "Verificar",
            doSendCode: "Enviar código",
            invalidOTPDefault: "Código de acceso no válido.",
            invalidCode: "El código de verificación no coincide. Inténtalo de nuevo.",
            enterYourPassword: "Introduce tu contraseña",
            userDoesNotExist:
                'Este correo electrónico no está vinculado a una cuenta activa. Inténtalo de nuevo o <a href="{0}" class="csc-link-error">crea una cuenta nueva</a>.',
            emailExistsMessage:
                'Esta dirección de correo electrónico ya está en uso. <a href="{0}" class="csc-link-error js-sign-in-modal" style="margin: 0 10px;">Iniciar sesión</a> <a href="{1}" class="csc-link-error js-reset-password-link">Restablecer contraseña</a>',
            emailAlreadyInUseMatch: "ya está en uso",
            passwordNotConfigured:
                '<a href="{0}" class="csc-link-error">Crea una contraseña</a> ahora para terminar de configurar tu cuenta de Real Rewards.',
            authCodeInvalid: "El código de verificación no coincide. Inténtalo de nuevo.",
            authCodeExpired: "Tu código ha caducado. Solicita un nuevo código.",
            basePrefixLink: "${properties.legalBasePrefixLink}",
            authCodeMaxAttemptsExceeded:
                "<span class='message-one'>Has superado el número máximo de códigos que puedes solicitar en 30 minutos.</span>Necesitas ayuda? Ponte en contacto con el <a id='customer-service' rel='noopener noreferrer' class='csc-link max-attempts-exceeded' target='_blank' href='{0}/{1}/{2}/content/help/contact-us'>Servicio de Atención al Cliente</a>.",
            accountLockedBruteForce:
                "Parece que tienes problemas para iniciar sesión. Hemos bloqueado tu cuenta durante {0} minutos para mayor seguridad.",
            accountLockoutWarning:
                "El nombre de usuario o la contraseña introducidos son incorrectos y te queda 1 intento antes de que tu cuenta sea bloqueada.",
            invalidPasswordHistoryMessage:
                "Your new password cannot match your previous three passwords.",
            newCodeSentMessage:
                "<span class='message-header'>¡Nuevo código enviado!</span> <span class='message-one'>Se ha enviado un nuevo código de verificación a tu método de entrega seleccionado.</span>",
            smsOTPLogin: "Envía un código por mensaje de texto a",
            emailOTPLogin: "Enviar un código por correo electrónico a {0}",
            passwordLogin: "Contraseña",
            passwordAlreadyExists: "Ya existe una contraseña para esta cuenta."
        },
        "es-INTL": {
            forgotPassword: "¿Has olvidado la contraseña?",
            forgotPasswordMessage:
                "¿Has olvidado tu contraseña? Te enviaremos un enlace para restablecerlo.",
            createAccountMessage:
                "¡Obtén recompensas cada vez que compres! Gana un 4 % de vuelta (¡o más!) en recompensas en cada compra, además de ventajas de envío y mucho más.",
            createANewPasswordMessage:
                "Introduce la dirección de correo electrónico que proporcionaste en la tienda. Te enviaremos un código de un solo uso para confirmar tu identidad y crear una contraseña.createAPasswordMessage=¿Te has registrado en Real Rewards en la tienda?",
            updatePasswordDescription:
                "8-25 caracteres, incluida una letra y un número, y diferente de tus últimas 5 contraseñas",
            passwordNew: "Nueva contraseña",
            authCodeMaxAttemptsExceeded:
                "Has superado el número máximo de códigos que puedes solicitar en 30 minutos.<br/>¿Necesitas ayuda? Ponte en contacto con el <a id='customer-service' rel='noopener noreferrer' class='csc-link max-attempts-exceeded' target='_blank' href='{0}/{1}/{2}/content/help/contact-us'>Servicio de Atención al Cliente</a>.",
            accountLockedBruteForce:
                "Espera, hay un problema. Parece que tienes problemas para iniciar sesión. Hemos bloqueado tu cuenta durante {0} minutos por seguridad.",


            
            loginAccountTitle: "Iniciar sesión",
            emailForgotTitle: "Restablecer contraseña",
            registerTitle: "Crear una cuenta",
            doRegister: "Crear una cuenta",
            rrPerksHeader: "Gana un 4 % de vuelta, ¡o más!<span>*</span>",
            rrPerksTitle: "Compra. Obtén recompensas. Siempre.",
            rrPerksDesc: "Además de ventajas de envío y mucho más.",
            missingFirstNameMessage: "Introduce tu nombre.",
            invalidUserMessage: "Tu correo electrónico y tu contraseña son incorrectos.",
            invalidEmailMessage: "Introduce una dirección de correo electrónico válida.",
            missingLastNameMessage: "Introduce tus apellidos.",
            missingEmailMessage: "Introduce tu dirección de correo electrónico.",
            missingPasswordMessage: "Introduce tu contraseña.",
            missingConfirmPasswordMessage: "Vuelve a introducir tu contraseña.",
            noConfirmPasswordMatchMessage:
                "Por favor confirme la contraseña que ha introducido",
            missingBirthMonthMessage: "Introduce tu mes de cumpleaños.",
            missingBirthDayMessage: "Introduce tu fecha de cumpleaños.",
            invalidDateMessage: "Introduce un día válido.",
            passwordWithOutValidation:
                "Por favor, introduce una contraseña que contenga entre 8 y 25 caracteres con al menos una letra y un número.",
            missingPostalCode: "Introduce tu código postal.",
            invalidPostalCode:
                "Por favor, ingrese un código postal válido de Estados Unidos, Canadá o Puerto Rico.",
            invalidPhoneNumber: "Introduce un número de teléfono válido.",
            missingPhoneNumber: "Introduce tu número de teléfono.",
            missingFormInput: "Introduce un valor.",
            loginPasswordRequirements: "8-25 caracteres",
            forgotPasswordTitle: "Contraseña olvidada",
            missingUsernameMessage: "Introduce tu dirección de correo electrónico.",
            doSend: "Enviar enlace de restablecimiento",
            doEdit: "Editar",
            doSave: "Guardar",
            doSetPassword: "Establecer contraseña",
            doSendLink: "Enviar Enlace",
            sendNewLink: "Enviar nuevo enlace",
            doLogIn: "Continuar",
            rememberMeTooltip:
                "Mantén la sesión iniciada en este dispositivo para un acceso más rápido. Por tu seguridad, solo selecciona esta opción en un dispositivo personal o de confianza.",
            keepMeSignedIn: "Mantenerme conectado",
            createAccountAction: "Regístrate, ¡es gratis!",
            createAPasswordMessage: "¿Te has registrado en Real Rewards en la tienda?",
            createAPassword: "Crear una Contraseña",
            createAPasswordTitle: "Crear una contraseña",
            enableFaceId: "Habilitar FaceId",
            username: "Nombre de usuario",
            password: "Contraseña",
            passwordRequirements: "8-25 caracteres, incluida una letra y un número",
            passwordConfirm: "Confirmar contraseña",
            passwordPlaceholder: "Contraseña",
            email: "Correo electrónico",
            firstName: "Nombre",
            lastName: "Apellidos",
            postalCode: "Código postal",
            phoneNumber: "Número de teléfono",
            phoneNumberMessage:
                "Obtén un acceso más fácil a la cuenta y a las recompensas. No te preocupes, ¡no te enviaremos mensajes de texto!",
            termsText:
                'Acepto los <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/terms-conditions">Términos y condiciones</a> de Real Rewards y doy mi consentimiento a las prácticas de recopilación de datos descritas en el <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/privacy-notice">Aviso de privacidad</a>, incluido el <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/real-rewards-information">Aviso de incentivo financiero de California</a>.',
            termsFirstParagraph:
                "Te enviaremos un correo electrónico o mensajes de texto a la información de contacto anterior. Oferta válida solo para nuevos suscriptores de correo electrónico y mensajes de texto. Al seleccionar los mensajes de texto de AE o Aerie, das tu consentimiento para recibir mensajes de texto de marketing móvil recurrentes de AE o Aerie en el número de móvil que has proporcionado anteriormente. Aceptas que los mensajes se pueden enviar mediante un marcador automático. No se requiere el consentimiento para comprar. Se pueden aplicar tarifas de mensajes y datos.",
            termsSecondParagraph:
                'Envía "HELP" para obtener ayuda o "STOP" para cancelar la suscripción en cualquier momento al 32453. Cualquier información que proporciones se tratará de acuerdo con nuestro Aviso de privacidad y Términos de uso.',
            termsSupportedCarriers: "Operadores admitidos",
            termsFinalMessage:
                "Real Rewards es solo para clientes de EE. UU. y Canadá. Al crear una cuenta, afirmas que has leído, entendido y aceptado los Términos de uso.",
            appNotifications: "Notificaciones de la aplicación",
            optional: "Opcional",
            pushNotifications: "Notificaciones push",
            resetPasswordTitle: "Restablecer contraseña",
            updatePasswordTitle: "Actualizar contraseña",
            youRequestedAChange: "solicitaste un cambio…",
            resetPasswordLinkDisclaimer:
                "Este enlace caducará en 5 minutos o después de que cambies tu contraseña. Tu contraseña actual seguirá funcionando hasta que la restablezcas. Si no solicitaste que se restableciera tu contraseña (o recuerdas tu contraseña anterior), simplemente ignora este correo electrónico.",
            needHelpLetsChat: "¿Necesitas ayuda? Hablemos.",
            liveChat: "Chat en vivo",
            emailUs: "Envíanos un correo electrónico",
            privacyNotices: "Avisos de privacidad",
            signUpForEmail: "Suscríbete para recibir correos electrónicos",
            addToAddressBook:
                "Añade [ae@notifications.ae.com] a tu libreta de direcciones.",
            preferences:
                "Suscríbete a nuestros correos electrónicos y obtén un 10% de descuento",
            preferencesMessage:
                "Obtenga una oferta exclusiva al registrarse, además de acceso privilegiado a aún más ofertas, novedades, consejos de estilo y más.",
            birthdayMessage:
                "¡Comparte tu fecha de cumpleaños y recibe una recompensa extra cada año!",
            birthMonth: "Mes",
            aerieTexts: "Mensajes de texto de Aerie",
            aeTexts: "Mensajes de texto de AE",
            textSignup:
                "Regístrate para recibir mensajes de texto y obtén un 15% de descuento (¡de regalo!).",
            emailSignup:
                "Regístrate para recibir correos electrónicos y obtén un 10% de descuento.",
            aerieEmails: "Correos electrónicos de Aerie",
            aeEmails: "Correos electrónicos de AE",
            birthDay: "Día",
            january: "Enero",
            february: "Febrero",
            march: "Marzo",
            april: "Abril",
            may: "Mayo",
            june: "Junio",
            july: "Julio",
            august: "Agosto",
            september: "Septiembre",
            october: "Octubre",
            november: "Noviembre",
            december: "Diciembre",
            ageConsentMessage: "Tengo al menos 16 años.",
            birthday: "Cumpleaños",
            learnMore: "Más información",
            emailSentMessage:
                "<span class='message-header'>¡Correo electrónico enviado!</span> <span class='message-one'>Revisa tu correo electrónico para ver un enlace para restablecer tu contraseña.</span> <span class='message-two'>¿Aún necesitas ayuda? Contacta a <a id='customer-service' class='csc-link' target='_parent' href='{0}/{1}/{2}/content/help/contact-us'>Servicio al Cliente</a></span>",
            forgotPasswordSuccessMessage:
                "Revisa tu correo electrónico para ver un enlace para restablecer tu contraseña.",
            createPasswordSuccessMessage:
                "Revisa tu correo electrónico para ver un enlace para crear tu contraseña.",
            invalidPasswordMessage: "Introduce tu dirección de correo electrónico.",
            doClickHere: "Haga clic aquí",
            expiredActionMessage: "Action expired. Please continue with login now.",
            accountHasBeenUpdated: "Your account has been updated.",
            continueShopping: "Continue shopping",
            expiredActionTokenNoSessionMessage:
                "El enlace de restablecimiento que intentas utilizar ha caducado o ya se ha utilizado anteriormente.",
            expiredActionTokenNoSessionMessageTail:
                "si aún necesitas restablecer tu contraseña para volver a Iniciar sesión y solicitar un nuevo enlace.",
            pageExpiredTitle: "Enlace caducado",
            expiredActionTokenNoSessionMessageCopy:
                "Si aún necesitas establecer tu contraseña, introduce tu correo electrónico a continuación y te enviaremos un nuevo enlace.",
            expiredActionTokenNoSessionMessageNeedHelp:
                "¿Necesitas ayuda? Contacta con el Servicio de Atención al Cliente en el 1 (888) 232-4535 o a través del <a id='customer-service' class='csc-link' target='_blank' href='{0}/{1}/{2}/content/help/contact-us'>Chat en Vivo</a>.",
            loginSelect: "Elige un método para iniciar sesión",
            loginSelectKeyframe: "Elija un método de verificación",
            termsFirstParagraphIntl: "Algún otro mensaje",
            otpInputFormEmail:
                "Introduce el código que te hemos enviado por correo electrónico.",
            otpInputFormSMS: "Introduce el código que te hemos enviado al {0}",
            otpInputFormSMSFallback:
                "Introduce el código que te hemos enviado a tu teléfono",
            doResendCodeTimer: "Reenviar código en",
            doResendCode: "Reenviar Código",
            otpSelectDescription:
                "Verifica con un código de un solo uso para actualizar tu correo electrónico o número de teléfono.<br><br>Elige cómo recibir tu código:",
            otpSelectDescriptionMfaEnable:
                "Mantén tu cuenta segura con un código de un solo uso cada vez que inicies sesión desde una nueva ubicación.<br><br>Elige cómo recibir tu código:",
            otpSelectDescriptionMfaDisable:
                "Para desactivar la verificación en dos pasos, elige cómo recibir tu código de un solo uso a continuación.",
            mobileNumberNotProvided: "Número de teléfono no proporcionado",
            doDisableMFA: "Desactivar la autenticación de dos factores",
            doEnableMFA: "Activar la autenticación de dos factores",
            doVerify: "Verificar",
            doSendCode: "Enviar código",
            invalidOTPDefault: "Código de acceso no válido.",
            invalidCode: "El código de verificación no coincide. Inténtalo de nuevo.",
            enterYourPassword: "Introduce tu contraseña",
            userDoesNotExist:
                'Este correo electrónico no está vinculado a una cuenta activa. Inténtalo de nuevo o <a href="{0}" class="csc-link-error">crea una cuenta nueva</a>.',
            emailExistsMessage:
                'Esta dirección de correo electrónico ya está en uso. <a href="{0}" class="csc-link-error js-sign-in-modal" style="margin: 0 10px;">Iniciar sesión</a> <a href="{1}" class="csc-link-error js-reset-password-link">Restablecer contraseña</a>',
            emailAlreadyInUseMatch: "ya está en uso",
            passwordNotConfigured:
                '<a href="{0}" class="csc-link-error">Crea una contraseña</a> ahora para terminar de configurar tu cuenta de Real Rewards.',
            authCodeInvalid: "El código de verificación no coincide. Inténtalo de nuevo.",
            authCodeExpired: "Tu código ha caducado. Solicita un nuevo código.",
            basePrefixLink: "${properties.legalBasePrefixLink}",
            accountLockoutWarning:
                "El nombre de usuario o la contraseña introducidos son incorrectos y te queda 1 intento antes de que tu cuenta sea bloqueada.",
            invalidPasswordHistoryMessage:
                "Your new password cannot match your previous three passwords.",
            newCodeSentMessage:
                "<span class='message-header'>¡Nuevo código enviado!</span> <span class='message-one'>Se ha enviado un nuevo código de verificación a tu método de entrega seleccionado.</span>",
            smsOTPLogin: "Envía un código por mensaje de texto a",
            emailOTPLogin: "Enviar un código por correo electrónico a {0}",
            passwordLogin: "Contraseña",
            passwordAlreadyExists: "Ya existe una contraseña para esta cuenta."
        },
        "es-MX": {
            forgotPassword: "¿Has olvidado la contraseña?",
            createAccountMessage:
                "¡Obtén recompensas cada vez que compres! Gana un 4 % de vuelta (¡o más!) en recompensas en cada compra, además de ventajas de envío y mucho más.",
            updatePasswordDescription:
                "8-25 caracteres, incluida una letra y un número, y diferente de tus últimas 5 contraseñas",
            passwordNew: "Nueva contraseña",
            authCodeMaxAttemptsExceeded:
                "Has superado el número máximo de códigos que puedes solicitar en 30 minutos.<br/>¿Necesitas ayuda? Ponte en contacto con el <a id='customer-service' rel='noopener noreferrer' class='csc-link max-attempts-exceeded' target='_blank' href='{0}/{1}/{2}/content/help/contact-us'>Servicio de Atención al Cliente</a>.",
            accountLockedBruteForce:
                "Espera, hay un problema. Parece que tienes problemas para iniciar sesión. Hemos bloqueado tu cuenta durante {0} minutos por seguridad.",


            loginAccountTitle: "Iniciar sesión",
            emailForgotTitle: "Restablecer contraseña",
            registerTitle: "Crear una cuenta",
            doRegister: "Crear una cuenta",
            rrPerksHeader: "Gana un 4 % de vuelta, ¡o más!<span>*</span>",
            rrPerksTitle: "Compra. Obtén recompensas. Siempre.",
            rrPerksDesc: "Además de ventajas de envío y mucho más.",
            missingFirstNameMessage: "Introduce tu nombre.",
            invalidUserMessage: "Tu correo electrónico y tu contraseña son incorrectos.",
            invalidEmailMessage: "Introduce una dirección de correo electrónico válida.",
            missingLastNameMessage: "Introduce tus apellidos.",
            missingEmailMessage: "Introduce tu dirección de correo electrónico.",
            missingPasswordMessage: "Introduce tu contraseña.",
            missingConfirmPasswordMessage: "Vuelve a introducir tu contraseña.",
            noConfirmPasswordMatchMessage:
                "Por favor confirme la contraseña que ha introducido",
            missingBirthMonthMessage: "Introduce tu mes de cumpleaños.",
            missingBirthDayMessage: "Introduce tu fecha de cumpleaños.",
            invalidDateMessage: "Introduce un día válido.",
            passwordWithOutValidation:
                "Por favor, introduce una contraseña que contenga entre 8 y 25 caracteres con al menos una letra y un número.",
            missingPostalCode: "Introduce tu código postal.",
            invalidPostalCode:
                "Por favor, ingrese un código postal válido de Estados Unidos, Canadá o Puerto Rico.",
            invalidPhoneNumber: "Introduce un número de teléfono válido.",
            missingPhoneNumber: "Introduce tu número de teléfono.",
            missingFormInput: "Introduce un valor.",
            loginPasswordRequirements: "8-25 caracteres",
            forgotPasswordTitle: "Contraseña olvidada",
            forgotPasswordMessage: "Te enviaremos un enlace para restablecerlo.",
            missingUsernameMessage: "Introduce tu dirección de correo electrónico.",
            doSend: "Enviar enlace de restablecimiento",
            doEdit: "Editar",
            doSave: "Guardar",
            doSetPassword: "Establecer contraseña",
            doSendLink: "Enviar Enlace",
            sendNewLink: "Enviar nuevo enlace",
            doLogIn: "Continuar",
            rememberMeTooltip:
                "Mantén la sesión iniciada en este dispositivo para un acceso más rápido. Por tu seguridad, solo selecciona esta opción en un dispositivo personal o de confianza.",
            keepMeSignedIn: "Mantenerme conectado",
            createAccountAction: "Regístrate, ¡es gratis!",
            createANewPasswordMessage:
                "Introduce la dirección de correo electrónico que proporcionaste en la tienda. Te enviaremos un código de un solo uso para confirmar tu identidad y crear una contraseña.",
            createAPasswordMessage: "¿Te has registrado en Real Rewards en la tienda?",
            createAPassword: "Crear una Contraseña",
            createAPasswordTitle: "Crear una contraseña",
            enableFaceId: "Habilitar FaceId",
            username: "Nombre de usuario",
            password: "Contraseña",
            passwordRequirements: "8-25 caracteres, incluida una letra y un número",
            passwordConfirm: "Confirmar contraseña",
            passwordPlaceholder: "Contraseña",
            email: "Correo electrónico",
            firstName: "Nombre",
            lastName: "Apellidos",
            postalCode: "Código postal",
            phoneNumber: "Número de teléfono",
            phoneNumberMessage:
                "Obtén un acceso más fácil a la cuenta y a las recompensas. No te preocupes, ¡no te enviaremos mensajes de texto!",
            termsText:
                'Acepto los <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/terms-conditions">Términos y condiciones</a> de Real Rewards y doy mi consentimiento a las prácticas de recopilación de datos descritas en el <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/privacy-notice">Aviso de privacidad</a>, incluido el <a target="_blank" rel="noopener noreferrer" href="{0}/{1}/{2}/content/help/real-rewards-information">Aviso de incentivo financiero de California</a>.',
            termsFirstParagraph:
                "Te enviaremos un correo electrónico o mensajes de texto a la información de contacto anterior. Oferta válida solo para nuevos suscriptores de correo electrónico y mensajes de texto. Al seleccionar los mensajes de texto de AE o Aerie, das tu consentimiento para recibir mensajes de texto de marketing móvil recurrentes de AE o Aerie en el número de móvil que has proporcionado anteriormente. Aceptas que los mensajes se pueden enviar mediante un marcador automático. No se requiere el consentimiento para comprar. Se pueden aplicar tarifas de mensajes y datos.",
            termsSecondParagraph:
                'Envía "HELP" para obtener ayuda o "STOP" para cancelar la suscripción en cualquier momento al 32453. Cualquier información que proporciones se tratará de acuerdo con nuestro Aviso de privacidad y Términos de uso.',
            termsSupportedCarriers: "Operadores admitidos",
            termsFinalMessage:
                "Real Rewards es solo para clientes de EE. UU. y Canadá. Al crear una cuenta, afirmas que has leído, entendido y aceptado los Términos de uso.",
            appNotifications: "Notificaciones de la aplicación",
            optional: "Opcional",
            pushNotifications: "Notificaciones push",
            resetPasswordTitle: "Restablecer contraseña",
            updatePasswordTitle: "Actualizar contraseña",
            youRequestedAChange: "solicitaste un cambio…",
            resetPasswordLinkDisclaimer:
                "Este enlace caducará en 5 minutos o después de que cambies tu contraseña. Tu contraseña actual seguirá funcionando hasta que la restablezcas. Si no solicitaste que se restableciera tu contraseña (o recuerdas tu contraseña anterior), simplemente ignora este correo electrónico.",
            needHelpLetsChat: "¿Necesitas ayuda? Hablemos.",
            liveChat: "Chat en vivo",
            emailUs: "Envíanos un correo electrónico",
            privacyNotices: "Avisos de privacidad",
            signUpForEmail: "Suscríbete para recibir correos electrónicos",
            addToAddressBook:
                "Añade [ae@notifications.ae.com] a tu libreta de direcciones.",
            preferences:
                "Suscríbete a nuestros correos electrónicos y obtén un 10% de descuento",
            preferencesMessage:
                "Obtenga una oferta exclusiva al registrarse, además de acceso privilegiado a aún más ofertas, novedades, consejos de estilo y más.",
            birthdayMessage:
                "¡Comparte tu fecha de cumpleaños y recibe una recompensa extra cada año!",
            birthMonth: "Mes",
            aerieTexts: "Mensajes de texto de Aerie",
            aeTexts: "Mensajes de texto de AE",
            textSignup:
                "Regístrate para recibir mensajes de texto y obtén un 15% de descuento (¡de regalo!).",
            emailSignup:
                "Regístrate para recibir correos electrónicos y obtén un 10% de descuento.",
            aerieEmails: "Correos electrónicos de Aerie",
            aeEmails: "Correos electrónicos de AE",
            birthDay: "Día",
            january: "Enero",
            february: "Febrero",
            march: "Marzo",
            april: "Abril",
            may: "Mayo",
            june: "Junio",
            july: "Julio",
            august: "Agosto",
            september: "Septiembre",
            october: "Octubre",
            november: "Noviembre",
            december: "Diciembre",
            ageConsentMessage: "Tengo al menos 16 años.",
            birthday: "Cumpleaños",
            learnMore: "Más información",
            emailSentMessage:
                "<span class='message-header'>¡Correo electrónico enviado!</span> <span class='message-one'>Revisa tu correo electrónico para ver un enlace para restablecer tu contraseña.</span> <span class='message-two'>¿Aún necesitas ayuda? Contacta a <a id='customer-service' class='csc-link' target='_parent' href='{0}/{1}/{2}/content/help/contact-us'>Servicio al Cliente</a></span>",
            forgotPasswordSuccessMessage:
                "Revisa tu correo electrónico para ver un enlace para restablecer tu contraseña.",
            createPasswordSuccessMessage:
                "Revisa tu correo electrónico para ver un enlace para crear tu contraseña.",
            invalidPasswordMessage: "Introduce tu dirección de correo electrónico.",
            doClickHere: "Haga clic aquí",
            expiredActionMessage: "Action expired. Please continue with login now.",
            accountHasBeenUpdated: "Your account has been updated.",
            continueShopping: "Continue shopping",
            expiredActionTokenNoSessionMessage:
                "El enlace de restablecimiento que intentas utilizar ha caducado o ya se ha utilizado anteriormente.",
            expiredActionTokenNoSessionMessageTail:
                "si aún necesitas restablecer tu contraseña para volver a Iniciar sesión y solicitar un nuevo enlace.",
            pageExpiredTitle: "Enlace caducado",
            expiredActionTokenNoSessionMessageCopy:
                "Si aún necesitas establecer tu contraseña, introduce tu correo electrónico a continuación y te enviaremos un nuevo enlace.",
            expiredActionTokenNoSessionMessageNeedHelp:
                "¿Necesitas ayuda? Contacta con el Servicio de Atención al Cliente en el 1 (888) 232-4535 o a través del <a id='customer-service' class='csc-link' target='_blank' href='{0}/{1}/{2}/content/help/contact-us'>Chat en Vivo</a>.",
            loginSelect: "Elige un método para iniciar sesión",
            loginSelectKeyframe: "Elija un método de verificación",
            termsFirstParagraphIntl: "Algún otro mensaje",
            otpInputFormEmail:
                "Introduce el código que te hemos enviado por correo electrónico.",
            otpInputFormSMS: "Introduce el código que te hemos enviado al {0}",
            otpInputFormSMSFallback:
                "Introduce el código que te hemos enviado a tu teléfono",
            doResendCodeTimer: "Reenviar código en",
            doResendCode: "Reenviar Código",
            otpSelectDescription:
                "Verifica con un código de un solo uso para actualizar tu correo electrónico o número de teléfono.<br><br>Elige cómo recibir tu código:",
            otpSelectDescriptionMfaEnable:
                "Mantén tu cuenta segura con un código de un solo uso cada vez que inicies sesión desde una nueva ubicación.<br><br>Elige cómo recibir tu código:",
            otpSelectDescriptionMfaDisable:
                "Para desactivar la verificación en dos pasos, elige cómo recibir tu código de un solo uso a continuación.",
            mobileNumberNotProvided: "Número de teléfono no proporcionado",
            doDisableMFA: "Desactivar la autenticación de dos factores",
            doEnableMFA: "Activar la autenticación de dos factores",
            doVerify: "Verificar",
            doSendCode: "Enviar código",
            invalidOTPDefault: "Código de acceso no válido.",
            invalidCode: "El código de verificación no coincide. Inténtalo de nuevo.",
            enterYourPassword: "Introduce tu contraseña",
            userDoesNotExist:
                'Este correo electrónico no está vinculado a una cuenta activa. Inténtalo de nuevo o <a href="{0}" class="csc-link-error">crea una cuenta nueva</a>.',
            emailExistsMessage:
                'Esta dirección de correo electrónico ya está en uso. <a href="{0}" class="csc-link-error js-sign-in-modal" style="margin: 0 10px;">Iniciar sesión</a> <a href="{1}" class="csc-link-error js-reset-password-link">Restablecer contraseña</a>',
            emailAlreadyInUseMatch: "ya está en uso",
            passwordNotConfigured:
                '<a href="{0}" class="csc-link-error">Crea una contraseña</a> ahora para terminar de configurar tu cuenta de Real Rewards.',
            authCodeInvalid: "El código de verificación no coincide. Inténtalo de nuevo.",
            authCodeExpired: "Tu código ha caducado. Solicita un nuevo código.",
            basePrefixLink: "${properties.legalBasePrefixLink}",
            accountLockoutWarning:
                "El nombre de usuario o la contraseña introducidos son incorrectos y te queda 1 intento antes de que tu cuenta sea bloqueada.",
            invalidPasswordHistoryMessage:
                "Your new password cannot match your previous three passwords.",
            newCodeSentMessage:
                "<span class='message-header'>¡Nuevo código enviado!</span> <span class='message-one'>Se ha enviado un nuevo código de verificación a tu método de entrega seleccionado.</span>",
            smsOTPLogin: "Envía un código por mensaje de texto a",
            emailOTPLogin: "Enviar un código por correo electrónico a {0}",
            passwordLogin: "Contraseña",
            passwordAlreadyExists: "Ya existe una contraseña para esta cuenta."
        }
    })
    .build();

type I18n = typeof ofTypeI18n;

export { useI18n, type I18n };
