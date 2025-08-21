import { FC, lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { MasterLayout } from '../../_metronic/layout/MasterLayout'
import TopBarProgress from 'react-topbar-progress-indicator'
import { MenuTestPage } from '../pages/MenuTestPage'
import { getCSSVariableValue } from '../../_metronic/assets/ts/_utils'
import { WithChildren } from '../../_metronic/helpers'
import BuilderPageWrapper from '../pages/layout-builder/BuilderPageWrapper'
import { UserDetail } from '../pages/Partners/partnerDetail'
import { PartnerForm } from '../pages/Partners/partnerForm'
import { Partners } from '../pages/Partners/partners'
import { Settings } from '../pages/Settings/Settings'
import { DeliveryOptions } from '../pages/DeliveryOptions/deliveryOptions'
import { OptionForm } from '../pages/DeliveryOptions/deliveryOptionsForm'
import { Notifications } from '../pages/Notifications/Notification'
import { Orders } from '../pages/Orders/Orders'
import { Transactions } from '../pages/Transactions/Transactions'
import { Customers } from '../pages/Customers/Customers'
import DashboardWrapper from '../pages/dashboard/DashboardWrapper'
import { Categories } from '../pages/Categories/Categories'
import ChangePasswordForm from '../pages/changePassword/ChangePassword'
import { SettingsPage } from '../pages/Settings/SettingsList'
import { OrderDetail } from '../pages/Orders/orderDetail'
import { ServiceIcon } from '../pages/ServiceIcon/serviceIcon'
import { ServiceIconForm } from '../pages/ServiceIcon/serviceIconForm'
import { PeakupTiming } from '../pages/peakupTiming/peakupTiming'
import { PeakupTimingForm } from '../pages/peakupTiming/peakuptimingForm'
import { CMSPage } from '../pages/CMS/cms'
import { ContactUs } from '../pages/ContactUS/ContactUs'
import { OrderChat } from '../pages/Orders/orderChat'


const PrivateRoutes = () => {
  const ProfilePage = lazy(() => import('../modules/profile/ProfilePage'))
  const WizardsPage = lazy(() => import('../modules/wizards/WizardsPage'))
  const AccountPage = lazy(() => import('../modules/accounts/AccountPage'))
  const WidgetsPage = lazy(() => import('../modules/widgets/WidgetsPage'))
  const UsersPage = lazy(() => import('../modules/apps/user-management/UsersPage'))

  return (
    <Routes>
      <Route element={<MasterLayout />}>
        {/* Redirect to Dashboard after success login/registartion */}
        <Route path="/*" element={<Navigate to="/dashboard" />} />
        {/* Pages */}
        <Route path="dashboard" element={<DashboardWrapper />} />

        <Route
          path="partners*"
          element={
            <SuspensedView>
              <Partners />
            </SuspensedView>
          }
        />

        <Route
          path="categories*"
          element={
            <SuspensedView>
              <Categories />
            </SuspensedView>
          }
        />

        <Route
          path="categories/:id"
          element={
            <SuspensedView>
              <Categories />
            </SuspensedView>
          }
        />

        <Route
          path="change-password*"
          element={
            <SuspensedView>
              <ChangePasswordForm />
            </SuspensedView>
          }
        />

        <Route
          path="partners/:id"
          element={
            <SuspensedView>
              <UserDetail />
            </SuspensedView>
          }
        />

        <Route
          path="partners/edit/:id"
          element={
            <SuspensedView>
              <PartnerForm />
            </SuspensedView>
          }
        />

        <Route
          path="partners/add"
          element={
            <SuspensedView>
              <PartnerForm />
            </SuspensedView>
          }
        />

        <Route
          path="settings*"
          element={
            <SuspensedView>
              <SettingsPage />
            </SuspensedView>
          }
        />

        <Route
          path="settings/add"
          element={
            <SuspensedView>
              <Settings />
            </SuspensedView>
          }
        />

        <Route
          path="settings/edit/:id"
          element={
            <SuspensedView>
              <Settings />
            </SuspensedView>
          }
        />

        <Route
          path="notifications*"
          element={
            <SuspensedView>
              <Notifications />
            </SuspensedView>
          }
        />

        <Route
          path="transactions*"
          element={
            <SuspensedView>
              <Transactions />
            </SuspensedView>
          }
        />

        <Route
          path="customers*"
          element={
            <SuspensedView>
              <Customers />
            </SuspensedView>
          }
        />

        <Route
          path="contactus*"
          element={
            <SuspensedView>
              <ContactUs />
            </SuspensedView>
          }
        />

        <Route
          path="orders*"
          element={
            <SuspensedView>
              <Orders />
            </SuspensedView>
          }
        />


        <Route
          path="orders/:id"
          element={
            <SuspensedView>
              <OrderDetail />
            </SuspensedView>
          }
        />

        <Route
          path="orders/chat/:id"
          element={
            <SuspensedView>
              <OrderChat />
            </SuspensedView>
          }
        />

        <Route
          path="deliveryoptions*"
          element={
            <SuspensedView>
              <DeliveryOptions />
            </SuspensedView>
          }
        />

        <Route
          path="deliveryoptions/add"
          element={
            <SuspensedView>
              <OptionForm />
            </SuspensedView>
          }
        />

        <Route
          path="serviceIcon*"
          element={
            <SuspensedView>
              <ServiceIcon />
            </SuspensedView>
          }
        />

        <Route
          path="serviceIcon/add"
          element={
            <SuspensedView>
              <ServiceIconForm />
            </SuspensedView>
          }
        />

        <Route
          path="serviceIcon/edit/:id"
          element={
            <SuspensedView>
              <ServiceIconForm />
            </SuspensedView>
          }
        />

        <Route
          path="peakupTiming*"
          element={
            <SuspensedView>
              <PeakupTiming />
            </SuspensedView>
          }
        />

        <Route
          path="peakupTiming/add"
          element={
            <SuspensedView>
              <PeakupTimingForm />
            </SuspensedView>
          }
        />

        <Route
          path="cms*"
          element={
            <SuspensedView>
              <CMSPage />
            </SuspensedView>
          }
        />


        <Route
          path="deliveryoptions/edit/:id"
          element={
            <SuspensedView>
              <OptionForm />
            </SuspensedView>
          }
        />

        <Route
          path="builder"
          element={
            <SuspensedView>
              <BuilderPageWrapper />
            </SuspensedView>
          }
        />
        <Route path="menu-test" element={<MenuTestPage />} />
        <Route
          path="crafted/pages/profile/*"
          element={
            <SuspensedView>
              <ProfilePage />
            </SuspensedView>
          }
        />
        <Route
          path="crafted/pages/wizards/*"
          element={
            <SuspensedView>
              <WizardsPage />
            </SuspensedView>
          }
        />
        <Route
          path="crafted/widgets/*"
          element={
            <SuspensedView>
              <WidgetsPage />
            </SuspensedView>
          }
        />
        <Route
          path="crafted/account/*"
          element={
            <SuspensedView>
              <AccountPage />
            </SuspensedView>
          }
        />
        <Route
          path="apps/user-management/*"
          element={
            <SuspensedView>
              <UsersPage />
            </SuspensedView>
          }
        />
        {/* Page Not Found */}
        <Route path="*" element={<Navigate to="/error/404" />} />
      </Route>
    </Routes>
  );
}

const SuspensedView: FC<WithChildren> = ({ children }) => {
  const baseColor = getCSSVariableValue('--bs-primary')
  TopBarProgress.config({
    barColors: {
      '0': baseColor,
    },
    barThickness: 1,
    shadowBlur: 5,
  })
  return <Suspense fallback={<TopBarProgress />}>{children}</Suspense>
}

export { PrivateRoutes }
