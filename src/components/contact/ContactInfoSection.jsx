import { FiClock, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { CONTACT_DETAILS } from "@/constants/aboutContent";

const CONTACT_ICONS = {
    map: FiMapPin,
    clock: FiClock,
    phone: FiPhone,
    mail: FiMail,
};

export const ContactInfoSection = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-4xl font-bold text-foreground">
                    Contact <span className="text-first">Thrift Heaven</span>
                </h1>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                    Have a question about sizing, item condition, or bulk orders? Reach out to our
                    team and we will get back to you promptly.
                </p>
            </div>

            <ul className="space-y-4">
                {CONTACT_DETAILS.map((detail) => {
                    const Icon = CONTACT_ICONS[detail.iconKey];
                    return (
                        <li
                            key={detail.id}
                            className="flex items-start gap-4 rounded-xl border border-warm-border bg-warm-surface p-4"
                        >
                            <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-link" />
                            <div>
                                <p className="text-sm font-semibold text-warm-heading">{detail.label}</p>
                                <p className="text-sm text-muted-foreground">{detail.value}</p>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};
