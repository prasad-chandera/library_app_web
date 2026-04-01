import styled from "styled-components";
import { Button, Form } from "antd";

export const LoginPageWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: #f0f2f5;
`;

export const LoginCard = styled.div`
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.1);
  padding: 40px 48px;
  width: 100%;
  max-width: 420px;
`;

export const LoginTitle = styled.h1`
  font-size: 24px;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 8px;
  text-align: center;
`;

export const LoginSubtitle = styled.p`
  font-size: 14px;
  color: #8c8c8c;
  text-align: center;
  margin-bottom: 32px;
`;

export const StyledForm = styled(Form)`
  .ant-form-item-explain-error {
    font-size: 12px;
  }
` as typeof Form;

export const SubmitButton = styled(Button)`
  width: 100%;
  height: 42px;
  font-size: 15px;
  font-weight: 600;
  border-radius: 6px;
  margin-top: 8px;
`;
