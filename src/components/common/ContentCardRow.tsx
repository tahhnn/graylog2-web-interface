/*
 * Copyright (C) 2020 Graylog, Inc.
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the Server Side Public License, version 1,
 * as published by MongoDB, Inc.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * Server Side Public License for more details.
 *
 * You should have received a copy of the Server Side Public License
 * along with this program. If not, see
 * <http://mongodb.com/licensing/server-side-public-license>.
 */
import React from 'react';
import styled, { css } from 'styled-components';
import classNames from 'classnames';

import { Row } from 'components/bootstrap';

const StyledContainer = styled(Row)<{ $isShadow?: boolean; $isCornerBorder?: boolean }>(
    ({ theme, $isShadow, $isCornerBorder }) => css`
    padding: 10px 10px;
    background-color: rgba(62, 64, 106, 0.5);
    margin-top: 12px;
    height: auto;
    width: 100%;
    position: relative;
    border: 1px #153e85c9 solid;
    border-radius: 6px;
    z-index: 2;
    margin-left: 0px !important;
    margin-right: 0px !important;
    ${$isShadow && css`
      box-shadow: 0px -2px 8px rgba(32, 32, 220, 0.5), 0px 2px 8px rgba(32, 32, 220, 0.5);
    `}

    ${$isCornerBorder && css`
      .corner {
        position: absolute;
        width: 17px;
        height: 17px;
        border: 2px solid #FFD601;
        z-index: 3;
      }

      .corner.top-left {
        top: 0px;
        left: 0px;
        border-bottom: none;
        border-right: none;
        border-top-left-radius: 5px;
      }

      .corner.top-right {
        top: 0px;
        right: 0px;
        border-bottom: none;
        border-left: none;
        border-top-right-radius: 5px;
      }

      .corner.bottom-left {
        bottom: 0px;
        left: 0px;
        border-top: none;
        border-right: none;
        border-bottom-left-radius: 5px;
      }

      .corner.bottom-right {
        bottom: 0px;
        right: 0px;
        border-top: none;
        border-left: none;
        border-bottom-right-radius: 5px;
      }

      .corner-radius {
        position: absolute;
        width: 8px;
        height: 8px;
        border: 2px solid #B59800;
        z-index: 4;
      }

      .corner-radius.top-left-radius {
        top: 0px;
        left: 0px;
        border-bottom: none;
        border-right: none;
        border-top-left-radius: 5px;
      }

      .corner-radius.top-right-radius {
        top: 0px;
        right: 0px;
        border-bottom: none;
        border-left: none;
        border-top-right-radius: 5px;
      }

      .corner-radius.bottom-left-radius {
        bottom: 0px;
        left: 0px;
        border-top: none;
        border-right: none;
        border-bottom-left-radius: 5px;
      }

      .corner-radius.bottom-right-radius {
        bottom: 0px;
        right: 0px;
        border-top: none;
        border-left: none;
        border-bottom-right-radius: 5px;
      }
    `}

    p {
      margin-top: 15px;
    }

    .actions-lg {
      float: right;
    }

    .actions-sm {
      padding-bottom: 15px;
    }

    .btn-lg {
      font-size: ${theme.fonts.size.large};
    }
  `,
);

type Props = {
    children: React.ReactNode;
    className?: string;
    isShadow?: boolean;
    isCornerBorder?: boolean;
};

const ContentCardRow = ({
    children,
    className = undefined,
    isShadow = false,
    isCornerBorder = true,
    ...props
}: Props) => (
    <StyledContainer
        className={classNames('content-head', className)}
        $isShadow={isShadow}
        $isCornerBorder={isCornerBorder}
        {...props}
    >
        {isCornerBorder && (
            <>
                <div className="corner top-left"></div>
                <div className="corner top-right"></div>
                <div className="corner bottom-left"></div>
                <div className="corner bottom-right"></div>
                <div className="corner-radius top-left-radius"></div>
                <div className="corner-radius top-right-radius"></div>
                <div className="corner-radius bottom-left-radius"></div>
                <div className="corner-radius bottom-right-radius"></div>
            </>
        )}
        {children}
    </StyledContainer>
);

export default ContentCardRow;
