import Label from "../atoms/Label";
import Input from "../atoms/Input";
import Select from "../atoms/Select";
import Textarea from "../atoms/Textarea";

const FormField = ({ as = "input", label, id, options, ...rest }) => (
  <div>
    <Label htmlFor={id}>{label}</Label>
    {as === "select" ? (
      <Select id={id} options={options} {...rest} />
    ) : as === "textarea" ? (
      <Textarea id={id} {...rest} />
    ) : (
      <Input id={id} {...rest} />
    )}
  </div>
);

export default FormField;
