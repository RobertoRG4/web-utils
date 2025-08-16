"use client";
import { Form, Input, Button, Link } from "@heroui/react";

const Login = () => {
  return (
    <div className="w-screen h-screen flex justify-center items-center flex-col">
      <h1 className="font-bold text-2xl pb-10">Inicio de sesion</h1>
      <Form className="w-full max-w-lg flex flex-col gap-10">
        <Input
          isRequired
          errorMessage="Please enter a valid username"
          label="Username"
          labelPlacement="outside"
          name="username"
          placeholder="Enter your username"
          type="text"
          size="md"
        />

        <Input
          isRequired
          errorMessage="Please enter a valid password"
          label="Password"
          labelPlacement="outside"
          name="email"
          placeholder="Enter your password"
          type="password"
          size="md"
        />
        <div className="flex justify-end gap-2 w-full">
          <Link color="primary" href="/changePassword">
            Cambio de contrasena
          </Link>
        </div>

        <div className="flex justify-center gap-2 w-full">
          <Button color="primary" type="submit" className="w-full">
            Enviar
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default Login;
