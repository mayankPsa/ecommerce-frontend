/* eslint-disable jsx-a11y/anchor-is-valid */
import { useEffect, useReducer, useRef, useState } from 'react'
import noUiSlider, { target } from 'nouislider'
import { useLayout } from '../../core'
import { KTIcon, NEW_ORDER_PLACED, SOCKET_ENDPOINT } from '../../../helpers'
import { DefaultTitle } from './page-title/DefaultTitle'
import { ThemeModeSwitcher } from '../../../partials'
import { Dropdown } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom';
import socketIOClient from "socket.io-client";
import { io } from 'socket.io-client';
import { useDispatch, useSelector } from 'react-redux'
import { setNotificationCount } from '../../../../app/redux/features/notification/notificationSlice'
import { socket } from '../../../../app/utlis/socketInstance'
import { useLocation } from 'react-router-dom';
import { FetchOrders } from '../../../../app/redux/features/orders/orderAction'
import { appendOrderChatMessage } from '../../../../app/redux/features/orders/orderSlice'
import { successMessage } from '../../../../app/utlis/common'


const HeaderToolbar = () => {
  const { classes } = useLayout();
  const dispatch: any = useDispatch();
  const [status, setStatus] = useState<string>('1')
  const navigate = useNavigate();
  // const socket: any = useRef(null);
  const { notificationCount } = useSelector((state: any) => state.notificationsSlice);
  const location = useLocation();
  const { usersPerPage, currentPage } = useSelector((state: any) => state.userCommonSlice);
  const isAdmin = useRef(false)
  const handleLogout = () => {
    localStorage.removeItem('token'); // or whatever key you're using
    window.location.href = '/';
  };

  const handleChangePassword = () => {
    navigate('/change-password');
  }

  useEffect(() => {
    socket.emit('registerAdmin');
    socket.on("notification", (data: any) => {
      console.log('Received test event++:', data);
      if((data?.message?.title) && (data?.message?.title === NEW_ORDER_PLACED)){
        successMessage(data?.message?.body)
        dispatch(FetchOrders({ page: currentPage, usersPerPage }));
      }
      dispatch(setNotificationCount(notificationCount + 1));
    });

    socket.on("cancelOrder", (data: any) => {
      dispatch(FetchOrders({ page: currentPage, usersPerPage }));
    });

    socket.on('newMessageNotification', (notification) => {
      if (!isAdmin.current) {
        dispatch(setNotificationCount(notificationCount + 1));
      }
      dispatch(FetchOrders({ page: currentPage, usersPerPage }));
    });

    socket.on('newMessage', (data) => {

      console.log('Received newMessage:', data);
      const orderId = data?.orderId;
      const chatRoute = `/orders/chat/${orderId}`;

      if (location.pathname === chatRoute) {
        isAdmin.current = true
        dispatch(appendOrderChatMessage(data));
      } else {
        dispatch(setNotificationCount(notificationCount + 1));
      }
    });

    socket.on('error', ({ message }) => {
    });

    return () => {
      socket.off('notification');
      socket.off('newMessageNotification');
      socket.off('newMessage');
      socket.off('error');
    };
  }, [notificationCount, dispatch, location.pathname]);

  const handleNotifications = () => {
    dispatch(setNotificationCount(0));// clear the counter
    navigate('/notifications');
  };

  useEffect(() => {
    const slider: target = document.querySelector('#kt_toolbar_slider') as target
    const rangeSliderValueElement: Element | null = document.querySelector(
      '#kt_toolbar_slider_value'
    )

    if (!slider) {
      return
    }

    slider.innerHTML = ''

    noUiSlider.create(slider, {
      start: [5],
      connect: [true, false],
      step: 1,
      range: {
        min: [1],
        max: [10],
      },
    })

    slider.noUiSlider?.on('update', function (values: any, handle: any) {
      if (!rangeSliderValueElement) {
        return
      }

      rangeSliderValueElement.innerHTML = parseInt(values[handle]).toFixed(1)
    })
  }, [])

  return (
    <div className='toolbar d-flex justify-content-end pe-4'>
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <button
          onClick={handleNotifications}
          className='notification'
          style={{ position: 'relative', background: 'none', border: 'none', padding: 0 }}
        >
          <i className="bi bi-bell-fill" style={{
            fontSize: 20,
            color: '#fff'
          }}></i>

          {notificationCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: 2,
                right: 2,
                width: 8,
                height: 8,
                background: 'linear-gradient(90deg, rgb(106, 133, 241) 0%, rgb(66, 227, 227) 100%)',
                borderRadius: '50%',
                display: 'inline-block',
                border: '1px solid white',
              }}
            ></span>
          )}
        </button>
      </div>

      {/* <div className='notification-wrapper'>
        <button onClick={() => handleNotifications()} className='notification'><i className="bi bi-bell-fill"></i></button>
        {notificationCount > 0 && (
          <span className='counter'>{notificationCount}</span>
        )}
      </div> */}
      <Dropdown className='profileToggle'>
        <Dropdown.Toggle className='d-flex gap-2 align-items-center' id="dropdown-basic">
          <h4>Admin</h4>
          {/* <img src='/media/avatars/blank.png' alt='blank'/> */}
        </Dropdown.Toggle>

        <Dropdown.Menu>
          <Dropdown.Item onClick={handleChangePassword}>
            <i className="bi bi-box-arrow-right text-black"></i> Change Password
          </Dropdown.Item>
          <Dropdown.Item onClick={handleLogout}>
            <i className="bi bi-box-arrow-right text-black"></i> Logout
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </div>
  )
}

export { HeaderToolbar }
