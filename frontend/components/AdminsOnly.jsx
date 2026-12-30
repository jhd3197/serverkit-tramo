import { Workflow } from 'lucide-react';
import { PageTopbar, useAuth, useTranslation } from 'serverkit-sdk';
import { EmptyState } from './primitives.jsx';

// The API answers automations to admins only: they act on the whole panel and
// can hold credentials. Everyone else gets the reason instead of failed loads.
export default function AdminsOnly({ children }) {
    const { t } = useTranslation();
    const { isAdmin } = useAuth();
    if (isAdmin) return children;
    return (
        <div className="page-container page-container--full-bleed sk-tabgroup tramo-page">
            <PageTopbar
                icon={<Workflow size={18} />}
                title={t('tramo.automationsPage.automations', 'Automations')}
            />
            <div className="sk-tabgroup__content">
                <div className="sk-tabgroup__inner">
                    <EmptyState
                        icon={Workflow}
                        title={t('tramo.automationsPage.onlyAdminsSeeAutomations', 'Only admins can see automations')}
                        description={t('tramo.automationsPage.automationsActOnTheWholePanel', 'They act on the whole panel and can hold passwords and tokens. Ask an admin if you need one.')}
                    />
                </div>
            </div>
        </div>
    );
}
