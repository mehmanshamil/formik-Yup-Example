import * as Yup from "yup";

export const FormSchema = Yup.object().shape({
  name: Yup.string().required("mutleq bu hisseni doldurun"),
  surname: Yup.string().required("mutleq bu hisseni doldurun"),
  password: Yup.string().required("paswordu daxil edin"),
  term: Yup.boolean()
    .oneOf([Yup.ref("true"), true])
    .required("mutleq sozlemeni baxib  doldurun"),
});
