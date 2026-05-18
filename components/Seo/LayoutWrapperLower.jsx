import seoConfig from "@seoConfig";

export const LayoutWrapperLower = () => {
  const isProduction = process.env.NEXT_PUBLIC_ENV === "PROD";

  return (
    <>
      {isProduction && (
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${seoConfig.FacebookPixelCode}&ev=${seoConfig.FbeventspageView}&noscript=1`}
            alt="fb-tracking"
          />
        </noscript>
      )}
    </>
  );
};
