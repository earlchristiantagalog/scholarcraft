export const clerkAppearance = {
  elements: {
    card: {
      background: "rgba(255, 255, 255, 0.03)",
      backdropFilter: "blur(20px)",
      border: "1px solid rgba(226, 232, 240, 0.1)",
      borderRadius: "1.25rem",
      boxShadow:
        "0 0 0 1px rgba(16, 185, 129, 0.05), 0 25px 50px -12px rgba(0, 0, 0, 0.25)",
      padding: "2rem",
    },

    headerTitle: {
      color: "#F8FAFC",
      fontSize: "1.5rem",
      fontWeight: "700",
      letterSpacing: "-0.025em",
    },

    headerSubtitle: {
      color: "#94A3B8",
      fontSize: "0.875rem",
      lineHeight: "1.5",
    },

    socialButtonsBlockButton: {
      background: "rgba(241, 245, 249, 0.05)",
      border: "1px solid rgba(226, 232, 240, 0.15)",
      borderRadius: "0.75rem",
      color: "#E2E8F0",
      fontSize: "0.875rem",
      fontWeight: "500",
      padding: "0.625rem 1rem",
      transition: "all 0.2s ease",
      "&:hover": {
        background: "rgba(241, 245, 249, 0.1)",
        border: "1px solid rgba(226, 232, 240, 0.25)",
      },
    },

    socialButtonsBlockButtonText: {
      color: "#E2E8F0",
      fontWeight: "500",
    },

    socialButtonsProviderIcon: {
      filter: "brightness(0.9)",
    },

    dividerLine: {
      background: "rgba(226, 232, 240, 0.1)",
    },

    dividerText: {
      color: "#64748B",
      fontSize: "0.75rem",
      fontWeight: "500",
    },

    formButtonPrimary: {
      background: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
      border: "none",
      borderRadius: "0.75rem",
      color: "#FFFFFF",
      fontSize: "0.875rem",
      fontWeight: "600",
      padding: "0.75rem 1.5rem",
      boxShadow: "0 4px 14px 0 rgba(16, 185, 129, 0.39)",
      transition: "all 0.2s ease",
      "&:hover": {
        background: "linear-gradient(135deg, #059669 0%, #047857 100%)",
        boxShadow: "0 6px 20px rgba(16, 185, 129, 0.5)",
        transform: "translateY(-1px)",
      },
      "&:active": {
        transform: "translateY(0)",
      },
    },

    formFieldInput: {
      background: "rgba(15, 23, 42, 0.6)",
      border: "1px solid rgba(226, 232, 240, 0.15)",
      borderRadius: "0.75rem",
      color: "#F8FAFC",
      fontSize: "0.875rem",
      padding: "0.75rem 1rem",
      transition: "all 0.2s ease",
      "&:focus": {
        border: "1px solid rgba(16, 185, 129, 0.5)",
        boxShadow: "0 0 0 3px rgba(16, 185, 129, 0.1)",
        outline: "none",
      },
      "&::placeholder": {
        color: "#475569",
      },
    },

    formFieldLabel: {
      color: "#CBD5E1",
      fontSize: "0.8125rem",
      fontWeight: "500",
      marginBottom: "0.375rem",
    },

    formFieldWarningText: {
      color: "#F59E0B",
      fontSize: "0.75rem",
    },

    formFieldErrorText: {
      color: "#EF4444",
      fontSize: "0.75rem",
    },

    footerActionLink: {
      color: "#10B981",
      fontSize: "0.875rem",
      fontWeight: "600",
      transition: "color 0.2s ease",
      "&:hover": {
        color: "#34D399",
      },
    },

    footerActionText: {
      color: "#94A3B8",
      fontSize: "0.875rem",
    },

    footer: {
      paddingTop: "1.5rem",
    },

    logoBox: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "0.5rem",
      marginBottom: "1.5rem",
    },

    rootBox: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      padding: "2rem",
    },

    navbar: {
      background: "rgba(15, 23, 42, 0.8)",
      backdropFilter: "blur(12px)",
      border: "1px solid rgba(226, 232, 240, 0.1)",
      borderRadius: "0.75rem",
    },

    navbarButton: {
      color: "#CBD5E1",
      "&:hover": {
        color: "#F8FAFC",
        background: "rgba(241, 245, 249, 0.05)",
      },
    },

    userButtonAvatarBox: {
      width: "2rem",
      height: "2rem",
      border: "2px solid rgba(16, 185, 129, 0.3)",
    },

    userButtonPopoverCard: {
      background: "rgba(15, 23, 42, 0.95)",
      backdropFilter: "blur(20px)",
      border: "1px solid rgba(226, 232, 240, 0.1)",
      borderRadius: "0.75rem",
      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
    },

    userButtonPopoverActionButton: {
      color: "#CBD5E1",
      borderRadius: "0.5rem",
      "&:hover": {
        background: "rgba(241, 245, 249, 0.05)",
        color: "#F8FAFC",
      },
    },

    userButtonPopoverActionButtonText: {
      color: "inherit",
    },

    userButtonPopoverFooter: {
      borderTop: "1px solid rgba(226, 232, 240, 0.1)",
    },

    organizationSwitcherTrigger: {
      background: "rgba(241, 245, 249, 0.05)",
      border: "1px solid rgba(226, 232, 240, 0.15)",
      borderRadius: "0.75rem",
      color: "#E2E8F0",
      padding: "0.5rem 0.75rem",
    },
  },

  variables: {
    colorPrimary: "#10B981",
    colorBackground: "#0F172A",
    colorInputBackground: "rgba(15, 23, 42, 0.6)",
    colorInputText: "#F8FAFC",
    colorText: "#F8FAFC",
    colorTextSecondary: "#94A3B8",
    colorTextOnPrimaryBackground: "#FFFFFF",
    colorDanger: "#EF4444",
    colorSuccess: "#10B981",
    borderRadius: "0.75rem",
    fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
  },
};
