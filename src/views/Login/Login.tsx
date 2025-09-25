import React from 'react'
import styles from './Login.module.scss'
import type { FormProps } from 'antd';
import { Button, Checkbox, Col, Row, Form, Input, message } from 'antd';
// import { useSelector } from 'react-redux'
// import type { RootState } from '../../stores'
import { useAppDispatch } from '../../stores'
import { loginAction, updateToken } from '../../stores/modules/users'
import classNames from 'classnames'
import { useNavigate } from 'react-router-dom';

type FieldType = {
  email?: string;
  pass?: string;
};


export default function Login() {
  const dispatch = useAppDispatch()
  const navigator = useNavigate()
  interface User  {
    email: string,
    pass: string
  }
  const testUsers:User[] = [
    {
      email: 'huangrong@imooc.com',
      pass: 'huangrong'
    },
    {
      email: 'hongqigong@imooc.com',
      pass: 'hongqigong'
    }
  ]
  const [form] = Form.useForm();

  const onFinish = (values:User) => {
    
    console.log('Success:', values);
    dispatch(loginAction(values)).then((action) => {
      const {errcode , token} = (action.payload as {[index: string]: unknown}).data as {[index: string]: unknown}
      if (errcode === 0 && typeof token === 'string') {
        dispatch(updateToken(token))
        message.success('登录成功')
        navigator('/')
      } else {
        message.error('登录失败')
      }
    })
  };

  const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };
  const autoLogin = (values:User) => {
    return () => {
      form.setFieldsValue(values)
      onFinish(values)
    }
  }
  return (
    <div className={styles.login}>
      <div className={styles.header}>
        <span className={styles['header-logo']}>
          <i className={classNames('iconfont icon-vue', styles['icon-vue'])}></i>
          <i className={classNames('iconfont icon-icon-test', styles['icon-icon-test'])}></i>
          <i className={classNames('iconfont icon-typescript', styles['icon-typescript'])}></i>
        </span>
        <span className={styles['header-title']}>在线考勤系统</span>
      </div>
      <div className={styles.desc}>
        零基础从入门到进阶，系统掌握前端三大热门技术(Vue、React、TypeScript)
      </div>
      <Form
        name="basic"
        labelCol={{ span: 6 }}
        wrapperCol={{ span: 18 }}
        style={{ maxWidth: 600 }}
        initialValues={{ remember: true }}
        onFinish={onFinish}
        className={styles.main}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
        form={form}
      >
        <Form.Item
          label="邮箱"
          name="email"
          rules={[{ type:'email', required: true, message: '请输入邮箱!' }]}
        >
          <Input placeholder='请输入邮箱' />
        </Form.Item>

        <Form.Item
          label="密码"
          name="pass"
          rules={[{ required: true, message: '请输入密码!' }]}
        >
          <Input.Password placeholder='请输入密码' autoComplete='' visibilityToggle={false} />
        </Form.Item>

        <Form.Item label={null} wrapperCol={{ offset: 6, span: 18 }}>
          <Button type="primary" htmlType="submit">
            登录
          </Button>
        </Form.Item>
      </Form>
      <div className={styles.users}>
        <Row>
          {testUsers.map((v) => <Col key={v.email} span={12}>
            <h3>
              测试账号，<Button onClick={autoLogin({email: v.email, pass: v.pass})}>一键登录</Button>
            </h3>
            <p>邮箱：{v.email}</p>
            <p>密码：{v.pass}</p>
          </Col>)}
        </Row>
      </div>
    </div>
  )
}
