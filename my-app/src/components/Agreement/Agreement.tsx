import './Agreement.css'

const Agreement = () => {
  return (
    <footer className="agreement">
      <input type="checkbox" id="agreement" />
      <label htmlFor="agreement">
        Принимаю пользовательское соглашение и даю согласие на обработку персональных данных
      </label>
    </footer>
  )
}

export default Agreement
