/* eslint-disable react/jsx-no-target-blank */
import { useIntl } from 'react-intl'
import { KTIcon } from '../../../helpers'
import { AsideMenuItemWithSub } from './AsideMenuItemWithSub'
import { AsideMenuItem } from './AsideMenuItem'
import { useDispatch } from 'react-redux'
import { logout } from '../../../../app/redux/features/auth/authActions'
import { useNavigate } from 'react-router-dom'
export function AsideMenuMain() {
  const intl = useIntl()
  const dispatch: any = useDispatch();
  const navigate = useNavigate()

  return (
    <>
      {/* <AsideMenuItem to='/categories' title='Categories' hasBullet={true} /> */}
      <AsideMenuItem to='/dashboard' title='Dashboard' hasBullet={true} />
      <AsideMenuItem to='/partners' title='Customers' hasBullet={true} />
      <AsideMenuItem to='/categories' title='Manage Service' hasBullet={true} />
      <AsideMenuItem to='/orders' title='Orders' hasBullet={true} />
      {/* <AsideMenuItem to='/settings' title='Service Fees' hasBullet={true} /> */}
      {/* <AsideMenuItem to='/serviceIcon' title='Services Icons' hasBullet={true} /> */}
      {/* <AsideMenuItem to='/customers' title='Customers' hasBullet={true} /> */}
      
      {/* <AsideMenuItem to='/peakupTiming' title='Laundry Peakup Timings' hasBullet={true} /> */}
      {/* <AsideMenuItem to='/deliveryoptions' title='Delivery Types' hasBullet={true} /> */}
      <AsideMenuItem to='/transactions' title='Transactions' hasBullet={true} />
      <AsideMenuItem to='/cms' title='Content Management' hasBullet={true} />
      {/* <AsideMenuItem to='/notifications' title='Notifications' hasBullet={true} /> */}
      {/* <AsideMenuItem to='/contactus' title='Contact Us' hasBullet={true} /> */}
    
      {/* <AsideMenuItem to='/test-events' title='Test Events' hasBullet={true} /> */}

      {/* <div className='menu-item'>
        <a
          className='menu-link'
          onClick={()=>handleLogout}
          style={{ cursor: 'pointer' }}
        >
          <span className='menu-icon'>
            <i className='fas fa-sign-out-alt'></i>
          </span>
          <span className='menu-title'>Logout</span>
        </a>
      </div> */}
    </>
  )
}
