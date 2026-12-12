'use client';

import { InputText, RenderIf, Template, Button, FieldError } from "@/components";
import { useState } from "react";
import { LoginForm, formScheme, validationScheme } from "./formScheme";
import { useFormik } from "formik";

export default function login() {

    const [loading, setLoding] = useState<boolean>(false);
    const [newUserState, setNewUserState] = useState<boolean>(false);

    //const formik = useFormik<LoginForm>({
    const { values, handleChange, handleSubmit, errors } = useFormik<LoginForm>({
        initialValues: formScheme,
        validationSchema: validationScheme,
        onSubmit: onSubmit
    })

    async function onSubmit(values: LoginForm) {
        setLoding(true);
        console.log(values);
        setLoding(false);
    }


    return (
        <Template loading={loading}>
            <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">

                <div className="sm:mx-auto sm:w-full sm:max-w-md">
                    <h2 className="mt-10 text-center text-1x1 front-bold leading-9 tracking-tight text-gray-900">
                        {newUserState ? "Create your account" : "Login to your account"}
                    </h2>
                </div>

                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                    <form onSubmit={handleSubmit} className="space-y-2">
                        <RenderIf condition={newUserState}>
                            <div>
                                <label className="block text-left text-sm font-medium leading-6 text-gray-900">Name:</label>
                                <div className="mt-2">
                                    <InputText style="w-full"
                                        id="name"
                                        value={values.name}
                                        onChange={handleChange}
                                    />
                                    <FieldError error={errors.name} />
                                </div>
                            </div>
                        </RenderIf>
                        <div>
                            <label className="block text-left text-sm font-medium leading-6 text-gray-900">Email:</label>
                            <div className="mt-2">
                                <InputText style="w-full"
                                    id="email"
                                    value={values.email}
                                    onChange={handleChange}
                                />
                                <FieldError error={errors.email} />
                            </div>
                        </div>

                        <div>
                            <label className="block text-left text-sm font-medium leading-6 text-gray-900">Password:</label>
                            <div className="mt-2">
                                <InputText style="w-full"
                                    id="password"
                                    type="password"
                                    value={values.password}
                                    onChange={handleChange}
                                />
                                <FieldError error={errors.password} />
                            </div>
                        </div>

                        <RenderIf condition={newUserState}>
                            <div>
                                <label className="block text-left text-sm font-medium leading-6 text-gray-900">Repeat Password:</label>
                                <div className="mt-2">
                                    <InputText style="w-full"
                                        id="passwordMatch"
                                        type="password"
                                        value={values.passwordMatch}
                                        onChange={handleChange}
                                    />
                                    <FieldError error={errors.passwordMatch} />
                                </div>
                            </div>
                        </RenderIf>

                        <div>
                            <RenderIf condition={newUserState}>
                                <Button type="submit"
                                    style="bg-indigo-700 
                                        hover:bg-indigo-500"
                                    label="Save" />
                                <Button type="button"
                                    style="bg-red-700 
                                        hover:bg-red-500 
                                        mx-2"
                                    label="Cancel"
                                    onClick={() => setNewUserState(false)} />
                            </RenderIf>
                            <RenderIf condition={!newUserState}>
                                <Button type="submit"
                                    style="bg-indigo-700 
                                        hover:bg-indigo-500" label="Login" />
                                <Button type="button"
                                    style="bg-red-700 
                                        hover:bg-red-500 
                                        mx-2"
                                    label="Sign Up"
                                    onClick={() => setNewUserState(true)} />
                            </RenderIf>
                        </div>
                    </form>
                </div>
            </div>
        </Template>
    );
}