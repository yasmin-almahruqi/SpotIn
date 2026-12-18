import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { spotinStore } from "../store";
import Login from "./Login";

// Login uses Redux and the router, so it is rendered inside both.
const showLogin = () =>
    render(
        <Provider store={spotinStore}>
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        </Provider>
    )

describe("Login page", () => {
    it("shows the email and password fields", () => {
        showLogin()
        expect(screen.getByLabelText("Email")).toBeInTheDocument()
        expect(screen.getByLabelText("Password")).toBeInTheDocument()
    })

    it("does not send an empty form and shows the Yup messages", async () => {
        showLogin()
        fireEvent.click(screen.getByRole("button", { name: "Login" }))
        expect(await screen.findByText("Please enter your email.")).toBeInTheDocument()
        expect(await screen.findByText("Please enter your password.")).toBeInTheDocument()
    })

    it("refuses an email in the wrong format", async () => {
        showLogin()
        fireEvent.change(screen.getByLabelText("Email"), { target: { value: "yasmin.com" } })
        fireEvent.blur(screen.getByLabelText("Email"))
        expect(await screen.findByText("Please enter a valid email.")).toBeInTheDocument()
    })
})
