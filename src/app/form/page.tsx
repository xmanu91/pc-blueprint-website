import { Header } from "../components/Header";
import { Form } from "../components/Form";
import { section } from "../styles/form-page.css";

export default function FormPage() {
    return <>
        <Header/>
        <section className={section}>
            <Form/>
        </section>
    </>
}
