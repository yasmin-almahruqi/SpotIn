import { FormGroup, Label, Input, FormFeedback } from 'reactstrap';

// One labelled input connected to a Formik form (shows the Yup error under the box).
export default function TextField({ formik, name, label, type = 'text', placeholder, ...rest }) {
  const invalid = formik.touched[name] && Boolean(formik.errors[name]);
  return (
    <FormGroup>
      <Label for={name}>{label}</Label>
      <Input
        id={name}
        type={type}
        placeholder={placeholder}
        invalid={invalid}
        {...formik.getFieldProps(name)}
        {...rest}
      />
      <FormFeedback>{formik.errors[name]}</FormFeedback>
    </FormGroup>
  );
}
