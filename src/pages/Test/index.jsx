import styles from "./styles.module.scss"

const Test = () => {
  return (
    <div>
      <div className={styles["my-header"]}>this is test header</div>
      <div>this is test content: {window.__APP_CONFIG__.API_BASE_URL}</div>
    </div>
  )
}

export default Test
