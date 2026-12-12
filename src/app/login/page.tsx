'use client';

import { InputText, RenderIf, Template, Button } from "@/components";
import { useState } from "react";

export default function login() {
    const [loading, setLoding] = useState<boolean>(false);
    const [newUserState, setNewUserState] = useState<boolean>(false);

    return (
        <Template loading={loading}>
            <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
                
                <div className="sm:mx-auto sm:w-full sm:max-w-md">
                    <h2 className="mt-10 text-center text-1x1 front-bold leading-9 tracking-tight text-gray-900">
                        {newUserState ? "Create your account" : "Login to your account"}
                    </h2>
                </div>

                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                    <form className="space-y-2">
                        <RenderIf condition={newUserState}>
                            <div>
                                <label className="block text-left text-sm font-medium leading-6 text-gray-900">Name:</label>
                                <div className="mt-2">
                                    <InputText style="w-full"
                                        id="name" />
                                </div>
                            </div>
                        </RenderIf>
                        <div>
                            <label className="block text-left text-sm font-medium leading-6 text-gray-900">Email:</label>
                            <div className="mt-2">
                                <InputText style="w-full"
                                    id="email"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-left text-sm font-medium leading-6 text-gray-900">Password:</label>
                            <div className="mt-2">
                                <InputText style="w-full"
                                    id="password"
                                    type="password"
                                />
                            </div>
                        </div>

                        <RenderIf condition={newUserState}>
                            <div>
                                <label className="block text-left text-sm font-medium leading-6 text-gray-900">Repeat Password:</label>
                                <div className="mt-2">
                                    <InputText style="w-full"
                                        id="passwordMatch"
                                        type="password"
                                    />
                                </div>
                            </div>
                        </RenderIf>

                        <div>
                            <RenderIf condition={newUserState}>
                                <Button type="submit" 
                                        style="bg-indigo-700 
                                        hover:bg-indigo-500" 
                                        label="Save"/>
                                <Button type="button" 
                                        style="bg-red-700 
                                        hover:bg-red-500 
                                        mx-2" 
                                        label="Cancel" 
                                        onClick={() => setNewUserState(false)}/>
                            </RenderIf>
                            <RenderIf condition={!newUserState}>
                                <Button type="submit" 
                                        style="bg-indigo-700 
                                        hover:bg-indigo-500" label="Login"/>
                                <Button type="button" 
                                        style="bg-red-700 
                                        hover:bg-red-500 
                                        mx-2" 
                                        label="Sign Up" 
                                        onClick={() => setNewUserState(true)}/>  
                            </RenderIf>
                        </div>
                    </form>
                </div>
            </div>
        </Template>
    );
}