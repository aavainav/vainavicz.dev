import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { FormModel } from "@forms/core";
import { FS438Form, S438FormModel, S438FormSchema } from "@forms/s438";
import "bootstrap/dist/css/bootstrap.min.css";

function Sandbox(): React.JSX.Element {
    const [form, setForm] = useState<S438FormModel>();

    useEffect(() => {
        FormModel.registerSchema(S438FormSchema.symbol, new S438FormSchema());
        new S438FormModel().initialize().then(setForm);
    }, []);

    if (!form) {
        return <div>Loading...</div>;
    }

    return <FS438Form form={form} onChange={setForm} />;
}

createRoot(document.getElementById("root")!).render(<Sandbox />);
