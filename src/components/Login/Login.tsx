import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, Input } from "antd";
import { LockOutlined, MailOutlined } from "@ant-design/icons";

import { loginSchema, LoginFormValues } from "@/schemas/auth";
import {
  LoginCard,
  LoginPageWrapper,
  LoginSubtitle,
  LoginTitle,
  StyledForm,
  SubmitButton,
} from "./Login.styles";

const Login = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      emailId: "",
      password: "",
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    console.log("Login values:", values);
    // TODO: wire up authentication logic
  };

  return (
    <LoginPageWrapper>
      <LoginCard>
        <LoginTitle>Welcome Back</LoginTitle>
        <LoginSubtitle>Sign in to your account to continue</LoginSubtitle>

        <StyledForm layout="vertical" onFinish={handleSubmit(onSubmit)}>
          <Controller
            name="emailId"
            control={control}
            render={({ field }) => (
              <Form.Item
                label="Email Address"
                validateStatus={errors.emailId ? "error" : ""}
                help={errors.emailId?.message}
              >
                <Input
                  {...field}
                  prefix={<MailOutlined />}
                  placeholder="Enter your email"
                  size="large"
                  autoComplete="email"
                />
              </Form.Item>
            )}
          />

          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <Form.Item
                label="Password"
                validateStatus={errors.password ? "error" : ""}
                help={errors.password?.message}
              >
                <Input.Password
                  {...field}
                  prefix={<LockOutlined />}
                  placeholder="Enter your password"
                  size="large"
                  autoComplete="current-password"
                />
              </Form.Item>
            )}
          />

          <SubmitButton
            type="primary"
            htmlType="submit"
            loading={isSubmitting}
          >
            Sign In
          </SubmitButton>
        </StyledForm>
      </LoginCard>
    </LoginPageWrapper>
  );
};

export default Login;
