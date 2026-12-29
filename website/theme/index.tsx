import Theme from 'rspress/theme';
import { withBase } from 'rspress/runtime';

function HomeShowcase() {
  return (
    <section
      style={{
        maxWidth: 1152,
        margin: '12px auto 64px',
        padding: '0 24px',
      }}
    >
      <div className="preview-frame">
        <img
          className="only-dark"
          src={withBase('/preview-dashboard-dark.png')}
          alt="Android Publisher 工作台总览（暗色模式）"
        />
        <img
          className="only-light"
          src={withBase('/preview-dashboard-light.png')}
          alt="Android Publisher 工作台总览（浅色模式）"
        />
      </div>
      <p className="preview-caption">
        工作台总览 · 随右上角切换暗 / 浅色主题（界面展示脱敏演示数据）
      </p>

      <div className="preview-grid-2">
        <div>
          <div className="preview-frame" style={{ marginTop: 0 }}>
            <img
              src={withBase('/preview-publish-dark.png')}
              alt="6 大商店一键并发提审"
            />
          </div>
          <p className="preview-caption">
            渠道发布 · 6 路并发上传、自动匹配分包与发版前预检
          </p>
        </div>
        <div>
          <div className="preview-frame" style={{ marginTop: 0 }}>
            <img
              src={withBase('/preview-distribution-dark.png')}
              alt="安装包归档与局域网扫码分发"
            />
          </div>
          <p className="preview-caption">
            分发与归档 · 真实 App 图标识别、局域网扫码与 OSS 同步
          </p>
        </div>
      </div>
    </section>
  );
}

const Layout = () => <Theme.Layout afterFeatures={<HomeShowcase />} />;

export default {
  ...Theme,
  Layout,
};

export * from 'rspress/theme';
