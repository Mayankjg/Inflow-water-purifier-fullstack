import SectionTitle from "@/components/SectionTitle";
import { InquiryForm } from "@/components/Forms";
export default function Inquiry() {
    return <div className="container-page py-10 md:py-12">
        <SectionTitle eyebrow="Let's find your solution" title="Request an installation or quote" description="Share a few details about your water requirement. Our team can follow up with you." />
        <div className="mx-auto max-w-3xl">
            <InquiryForm />
        </div>
    </div>
}
