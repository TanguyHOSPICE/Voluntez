import {
    Card,
    Input,
    Button,
    Typography,
  } from "@material-tailwind/react";

  //Ajouter un lien retour vers le sign in au clic sur "Annuler"
   
  export function SignInForgotPasswordForm() {
    return (
       <Card color="transparent" shadow={false}>
        <form className="flex flex-col mx-auto mt-36 w-80 max-w-screen-lg sm:w-96">
          <div className="mb-1 flex flex-col gap-6">
            <Typography variant="h6" color="blue-gray" className="-mb-3 font-poppins">
              Nouveau mot de passe
            </Typography>
            <Input
              type="password"
              size="lg"
              placeholder="********"
              className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
              labelProps={{
                className: "before:content-none after:content-none",
              }}
            />
            <Typography variant="h6" color="blue-gray" className="-mb-3 font-poppins">
              Confirmer
            </Typography>
            <Input
              type="password"
              size="lg"
              placeholder="********"
              className=" !border-t-blue-gray-200 focus:!border-t-gray-900"
              labelProps={{
                className: "before:content-none after:content-none",
              }}
            />
          </div>
          <Button className="mt-6 bg-Vblue-700 text-white font-poppins" fullWidth>
            Enregistrer
          </Button>
          <Typography color="gray" className="mt-4 text-center font-normal">
            {" "}
            <a href="/signin" className="font-medium text-gray-900 font-poppins">
            Annuler
            </a>
          </Typography>
        </form>
      </Card>
    );
  }